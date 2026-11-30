import { Howl } from 'howler'
import { SOUND_SOURCES, type SoundKey } from './sound'

export interface AudioSettings {
  enabled: boolean
  volume: number
  typing: boolean
}

const STORAGE_KEYS = {
  enabled: 'portfolio-sound-enabled',
  volume: 'portfolio-sound-volume',
  typing: 'portfolio-sound-typing',
}

const DEFAULT_SETTINGS: AudioSettings = {
  enabled: true,
  volume: 0.4,
  typing: false,
}

function readStorage(key: string): string | null {
  try {
    return typeof window !== 'undefined' ? window.localStorage.getItem(key) : null
  } catch {
    return null
  }
}

function writeStorage(key: string, value: string) {
  try {
    if (typeof window !== 'undefined') window.localStorage.setItem(key, value)
  } catch {
    /* storage unavailable */
  }
}

class AudioManager {
  private sounds = new Map<SoundKey, Howl>()
  private active = new Map<SoundKey, number>()
  private lastPlayed = new Map<SoundKey, number>()
  private listeners = new Set<() => void>()
  private typingListenerAttached = false
  private settings: AudioSettings

  constructor() {
    this.settings = this.loadSettings()
    this.buildSounds()
  }

  private loadSettings(): AudioSettings {
    const enabled = readStorage(STORAGE_KEYS.enabled)
    const volume = readStorage(STORAGE_KEYS.volume)
    const typing = readStorage(STORAGE_KEYS.typing)
    return {
      enabled: enabled === null ? DEFAULT_SETTINGS.enabled : enabled === 'true',
      volume: volume === null ? DEFAULT_SETTINGS.volume : Math.max(0, Math.min(1, Number(volume))),
      typing: typing === null ? DEFAULT_SETTINGS.typing : typing === 'true',
    }
  }

  private buildSounds() {
    ;(Object.keys(SOUND_SOURCES) as SoundKey[]).forEach((key) => {
      this.sounds.set(
        key,
        new Howl({
          src: [SOUND_SOURCES[key]],
          preload: true,
          html5: false,
          volume: this.settings.volume,
        }),
      )
    })
  }

  subscribe = (listener: () => void) => {
    this.listeners.add(listener)
    return () => {
      this.listeners.delete(listener)
    }
  }

  getSettings = () => this.settings

  private emit() {
    this.listeners.forEach((listener) => listener())
  }

  private persist() {
    writeStorage(STORAGE_KEYS.enabled, String(this.settings.enabled))
    writeStorage(STORAGE_KEYS.volume, String(this.settings.volume))
    writeStorage(STORAGE_KEYS.typing, String(this.settings.typing))
  }

  private stopAll() {
    this.active.forEach((id, key) => {
      this.sounds.get(key)?.stop(id)
    })
    this.active.clear()
  }

  private play(key: SoundKey) {
    if (!this.settings.enabled) return
    if (key === 'type' && !this.settings.typing) return

    const now = Date.now()
    const minInterval = key === 'hover' ? 55 : key === 'type' ? 28 : 0
    if (now - (this.lastPlayed.get(key) ?? 0) < minInterval) return
    this.lastPlayed.set(key, now)

    const sound = this.sounds.get(key)
    if (!sound) return

    // Non-pointer sounds silence anything else so layers never stack.
    if (key !== 'hover' && key !== 'type') {
      this.stopAll()
    } else {
      const previous = this.active.get(key)
      if (previous !== undefined) sound.stop(previous)
    }

    sound.volume(this.settings.volume)
    const id = sound.play()
    this.active.set(key, id)
    sound.once(
      'end',
      () => {
        if (this.active.get(key) === id) this.active.delete(key)
      },
      id,
    )
  }

  /** Public preview hook used by the sound settings panel. */
  preview(key: SoundKey) { this.play(key) }

  hover() { this.play('hover') }
  click() { this.play('click') }
  type() { this.play('type') }
  option() { this.play('option') }
  back() { this.play('back') }
  launch() { this.play('launch') }
  theme() { this.play('theme') }
  open() { this.play('open') }
  close() { this.play('close') }

  setEnabled(value: boolean) {
    this.settings = { ...this.settings, enabled: value }
    if (!value) this.stopAll()
    this.persist()
    this.emit()
  }

  setVolume(value: number) {
    const volume = Math.max(0, Math.min(1, value))
    this.settings = { ...this.settings, volume }
    this.sounds.forEach((sound) => sound.volume(volume))
    this.persist()
    this.emit()
  }

  setTypingEnabled(value: boolean) {
    this.settings = { ...this.settings, typing: value }
    this.persist()
    this.emit()
  }

  isEnabled() { return this.settings.enabled }
  isTypingEnabled() { return this.settings.typing }
  getVolume() { return this.settings.volume }

  /** Plays the typing tick when the user types in a form field. */
  initTypingListener() {
    if (this.typingListenerAttached || typeof document === 'undefined') return
    this.typingListenerAttached = true
    document.addEventListener('keydown', (event) => {
      if (!this.settings.enabled || !this.settings.typing) return
      const target = event.target as HTMLElement | null
      if (!target) return
      const tag = target.tagName
      const isField = tag === 'INPUT' || tag === 'TEXTAREA' || target.isContentEditable
      if (!isEditableText(event, isField)) return
      this.play('type')
    })
  }
}

function isEditableText(event: KeyboardEvent, isField: boolean): boolean {
  return isField && event.key.length === 1 && !event.metaKey && !event.ctrlKey && !event.altKey
}

export const audio = new AudioManager()
