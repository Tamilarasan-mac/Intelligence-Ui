import { Howl } from 'howler'

type SoundKey =
  | 'hover'
  | 'click'
  | 'type'
  | 'option'
  | 'back'
  | 'launch'
  | 'theme'
  | 'open'
  | 'close'

interface AudioOptions {
  volume?: number
  rate?: number
}

class AudioManager {
  private sounds: Map<SoundKey, Howl> = new Map()
  private enabled = true
  private volume = 0.4
  private initialized = false

  constructor() {
    this.loadSounds()
  }

  private loadSounds() {
    const silence = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA='

    const register = (key: SoundKey, src: string) => {
      this.sounds.set(key, new Howl({ src: [src], volume: this.volume, html5: true }))
    }

    register('hover', silence)
    register('click', silence)
    register('type', silence)
    register('option', silence)
    register('back', silence)
    register('launch', silence)
    register('theme', silence)
    register('open', silence)
    register('close', silence)

    this.initialized = true
  }

  private play(key: SoundKey, opts: AudioOptions = {}) {
    if (!this.enabled || !this.initialized) return
    const sound = this.sounds.get(key)
    if (!sound) return
    sound.volume(opts.volume ?? this.volume)
    if (opts.rate) sound.rate(opts.rate)
    sound.play()
  }

  hover() { this.play('hover') }
  click() { this.play('click', { rate: 1.1 }) }
  type() { this.play('type', { volume: 0.15 }) }
  option() { this.play('option', { rate: 0.9 }) }
  back() { this.play('back', { rate: 0.8 }) }
  launch() { this.play('launch', { rate: 1.2 }) }
  theme() { this.play('theme') }
  open() { this.play('open') }
  close() { this.play('close') }

  setEnabled(v: boolean) { this.enabled = v }
  setVolume(v: number) { this.volume = v }
  isEnabled() { return this.enabled }
}

export const audio = new AudioManager()
