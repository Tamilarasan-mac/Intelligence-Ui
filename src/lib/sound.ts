/**
 * Original sound design for the console interface.
 * Every sound is synthesized from scratch in the browser (sine partials +
 * envelopes) and encoded to WAV data URIs. No external audio files, no
 * licensed samples, no arcade-style effects — subtle, restrained tones.
 */

export type SoundKey =
  | 'hover'
  | 'click'
  | 'type'
  | 'option'
  | 'back'
  | 'launch'
  | 'theme'
  | 'open'
  | 'close'

const SAMPLE_RATE = 44100

interface ToneSpec {
  from: number
  to?: number
  duration: number
  volume: number
  partials?: Array<{ ratio: number; gain: number }>
  curve?: number
}

function synthesize({ from, to = from, duration, volume, partials, curve = 2 }: ToneSpec): Float32Array {
  const length = Math.max(1, Math.floor(SAMPLE_RATE * duration))
  const out = new Float32Array(length)
  const attack = Math.min(0.006, duration * 0.25)
  const attackProgress = attack / duration
  const harmonics = partials ?? [{ ratio: 1, gain: 1 }]

  let phase = 0

  for (let i = 0; i < length; i++) {
    const progress = i / (length - 1 || 1)
    const freq = from + (to - from) * progress
    phase += (2 * Math.PI * freq) / SAMPLE_RATE

    let sample = 0
    for (const h of harmonics) {
      sample += Math.sin(phase * h.ratio) * h.gain
    }

    // Soft attack, smooth power-curve decay to true zero (no clicks)
    let env: number
    if (progress < attackProgress) {
      env = progress / attackProgress
    } else {
      const p = (progress - attackProgress) / (1 - attackProgress)
      env = Math.pow(1 - p, curve)
    }

    out[i] = sample * volume * env
  }

  return out
}

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer)
  let binary = ''
  const chunk = 0x8000
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk))
  }
  return btoa(binary)
}

function encodeWav(samples: Float32Array): string {
  const bytesPerSample = 2
  const dataSize = samples.length * bytesPerSample
  const buffer = new ArrayBuffer(44 + dataSize)
  const view = new DataView(buffer)

  const writeString = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i))
  }

  writeString(0, 'RIFF')
  view.setUint32(4, 36 + dataSize, true)
  writeString(8, 'WAVE')
  writeString(12, 'fmt ')
  view.setUint32(16, 16, true) // PCM chunk size
  view.setUint16(20, 1, true) // PCM format
  view.setUint16(22, 1, true) // mono
  view.setUint32(24, SAMPLE_RATE, true)
  view.setUint32(28, SAMPLE_RATE * bytesPerSample, true)
  view.setUint16(32, bytesPerSample, true)
  view.setUint16(34, 16, true) // bits per sample
  writeString(36, 'data')
  view.setUint32(40, dataSize, true)

  let offset = 44
  for (let i = 0; i < samples.length; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]))
    view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true)
    offset += 2
  }

  return `data:audio/wav;base64,${arrayBufferToBase64(buffer)}`
}

interface SoundDefinition {
  spec: ToneSpec
}

const DEFINITIONS: Record<SoundKey, SoundDefinition> = {
  // Tiny glass-like tick for pointer hover
  hover: {
    spec: { from: 1560, to: 1320, duration: 0.035, volume: 0.16, curve: 3, partials: [{ ratio: 1, gain: 1 }, { ratio: 2, gain: 0.15 }] },
  },
  // Firm, low-latency confirmation click
  click: {
    spec: { from: 780, to: 620, duration: 0.06, volume: 0.3, curve: 2.4, partials: [{ ratio: 1, gain: 1 }, { ratio: 1.5, gain: 0.2 }] },
  },
  // Very soft keystroke tick
  type: {
    spec: { from: 1180, to: 980, duration: 0.022, volume: 0.1, curve: 3, partials: [{ ratio: 1, gain: 1 }] },
  },
  // Melodic option change
  option: {
    spec: { from: 500, to: 660, duration: 0.075, volume: 0.24, curve: 3, partials: [{ ratio: 1, gain: 1 }, { ratio: 2, gain: 0.25 }] },
  },
  // Descending back / dismiss
  back: {
    spec: { from: 560, to: 300, duration: 0.12, volume: 0.26, curve: 2.2, partials: [{ ratio: 1, gain: 1 }, { ratio: 2, gain: 0.2 }] },
  },
  // Cinematic project launch sweep
  launch: {
    spec: { from: 170, to: 760, duration: 0.55, volume: 0.32, curve: 1.7, partials: [{ ratio: 1, gain: 1 }, { ratio: 2, gain: 0.35 }, { ratio: 3, gain: 0.12 }] },
  },
  // Gentle two-tone theme shift
  theme: {
    spec: { from: 392, to: 784, duration: 0.2, volume: 0.24, curve: 2, partials: [{ ratio: 1, gain: 1 }, { ratio: 2, gain: 0.2 }] },
  },
  // Panel open whoosh
  open: {
    spec: { from: 260, to: 520, duration: 0.18, volume: 0.22, curve: 2.4, partials: [{ ratio: 1, gain: 1 }, { ratio: 1.5, gain: 0.2 }] },
  },
  // Panel close whoosh
  close: {
    spec: { from: 520, to: 240, duration: 0.18, volume: 0.22, curve: 2.4, partials: [{ ratio: 1, gain: 1 }, { ratio: 1.5, gain: 0.2 }] },
  },
}

export const SOUND_SOURCES: Record<SoundKey, string> = Object.fromEntries(
  (Object.keys(DEFINITIONS) as SoundKey[]).map((key) => [
    key,
    encodeWav(synthesize(DEFINITIONS[key].spec)),
  ]),
) as Record<SoundKey, string>
