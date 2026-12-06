/**
 * Gentle Web Audio API felt-piano / music-box engine in a 6/8 romantic sway.
 * Starts strictly in response to user interaction.
 * If a valid audio file exists at `customAudioUrl`, it plays that recording;
 * otherwise it gracefully falls back to the built-in felt-piano instrumental.
 */

const MELODY_NOTES_HZ: ReadonlyArray<{ freq: number; beats: number }> = [
  // Gentle 6/8 lyrical C-major romantic sway
  { freq: 392.0, beats: 1 },  // G4
  { freq: 392.0, beats: 1 },  // G4
  { freq: 440.0, beats: 1 },  // A4
  { freq: 392.0, beats: 1 },  // G4
  { freq: 349.23, beats: 1 }, // F4
  { freq: 329.63, beats: 1 }, // E4
  { freq: 293.66, beats: 1 }, // D4
  { freq: 329.63, beats: 1 }, // E4
  { freq: 293.66, beats: 1 }, // D4
  { freq: 261.63, beats: 3 }, // C4

  { freq: 329.63, beats: 1 }, // E4
  { freq: 349.23, beats: 1 }, // F4
  { freq: 392.0, beats: 2 },  // G4
  { freq: 440.0, beats: 1 },  // A4
  { freq: 392.0, beats: 1 },  // G4
  { freq: 349.23, beats: 2 }, // F4
  { freq: 329.63, beats: 1 }, // E4
  { freq: 293.66, beats: 3 }, // D4

  { freq: 349.23, beats: 1 }, // F4
  { freq: 392.0, beats: 1 },  // G4
  { freq: 440.0, beats: 2 },  // A4
  { freq: 523.25, beats: 1 }, // C5
  { freq: 493.88, beats: 1 }, // B4
  { freq: 440.0, beats: 1 },  // A4
  { freq: 392.0, beats: 2 },  // G4
  { freq: 329.63, beats: 1 }, // E4
  { freq: 293.66, beats: 1 }, // D4
  { freq: 261.63, beats: 4 }, // C4
]

export class RomanticAudioEngine {
  private audioCtx: AudioContext | null = null
  private masterGain: GainNode | null = null
  private schedulerTimer: number | null = null
  private noteIndex = 0
  private isRunning = false
  private isMuted = false
  private htmlAudio: HTMLAudioElement | null = null
  private customAudioUrl?: string

  constructor(customAudioUrl?: string) {
    this.customAudioUrl = customAudioUrl
  }

  public async play(): Promise<boolean> {
    if (this.isRunning) return true

    if (this.customAudioUrl && (await this.hasReachableAudioFile(this.customAudioUrl))) {
      try {
        if (!this.htmlAudio) {
          this.htmlAudio = new Audio(this.customAudioUrl)
          this.htmlAudio.loop = true
          this.htmlAudio.volume = this.isMuted ? 0 : 0.45
        }
        await this.htmlAudio.play()
        this.isRunning = true
        return true
      } catch {
        this.htmlAudio = null
        // Fall through to gentle Web Audio synth if custom audio cannot play
      }
    }

    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext

    if (!AudioContextClass) {
      this.isRunning = true
      return true
    }

    if (!this.audioCtx) {
      this.audioCtx = new AudioContextClass()
      this.masterGain = this.audioCtx.createGain()
      this.masterGain.gain.value = this.isMuted ? 0 : 0.16
      this.masterGain.connect(this.audioCtx.destination)
    }

    if (this.audioCtx.state === 'suspended') {
      await this.audioCtx.resume()
    }

    this.isRunning = true
    this.scheduleNextNote()
    return true
  }

  public pause(): void {
    this.isRunning = false
    if (this.schedulerTimer !== null) {
      window.clearTimeout(this.schedulerTimer)
      this.schedulerTimer = null
    }
    if (this.htmlAudio) {
      this.htmlAudio.pause()
    }
    if (this.audioCtx && this.audioCtx.state === 'running') {
      void this.audioCtx.suspend()
    }
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted
    if (this.htmlAudio) {
      this.htmlAudio.volume = muted ? 0 : 0.45
    }
    if (this.masterGain && this.audioCtx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.16, this.audioCtx.currentTime, 0.05)
    }
  }

  public destroy(): void {
    this.pause()
    if (this.htmlAudio) {
      this.htmlAudio.src = ''
      this.htmlAudio = null
    }
    if (this.audioCtx) {
      void this.audioCtx.close()
      this.audioCtx = null
      this.masterGain = null
    }
  }

  private async hasReachableAudioFile(url: string): Promise<boolean> {
    if (typeof fetch !== 'function') return false
    try {
      const response = await fetch(url, { method: 'HEAD' })
      if (!response.ok) return false
      const contentType = response.headers.get('content-type') ?? ''
      return contentType.startsWith('audio/') || contentType === 'application/octet-stream'
    } catch {
      return false
    }
  }

  private scheduleNextNote(): void {
    if (!this.isRunning || !this.audioCtx || !this.masterGain) return

    const step = MELODY_NOTES_HZ[this.noteIndex % MELODY_NOTES_HZ.length]
    this.noteIndex = (this.noteIndex + 1) % MELODY_NOTES_HZ.length

    const beatDurationSec = 0.42
    const durationSec = step.beats * beatDurationSec

    this.triggerFeltTone(step.freq, durationSec)
    if (this.noteIndex % 3 === 1) {
      this.triggerFeltTone(step.freq / 2, durationSec * 1.45, 0.34)
    }

    this.schedulerTimer = window.setTimeout(() => {
      this.scheduleNextNote()
    }, durationSec * 1000)
  }

  private triggerFeltTone(freq: number, durationSec: number, gainScale = 1): void {
    if (!this.audioCtx || !this.masterGain) return
    const now = this.audioCtx.currentTime

    const osc = this.audioCtx.createOscillator()
    const overtone = this.audioCtx.createOscillator()
    const filter = this.audioCtx.createBiquadFilter()
    const noteGain = this.audioCtx.createGain()

    osc.type = 'triangle'
    osc.frequency.setValueAtTime(freq, now)

    overtone.type = 'sine'
    overtone.frequency.setValueAtTime(freq * 2, now)

    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(1150, now)
    filter.Q.setValueAtTime(0.7, now)

    const peak = 0.28 * gainScale
    noteGain.gain.setValueAtTime(0.0001, now)
    noteGain.gain.exponentialRampToValueAtTime(peak, now + 0.045)
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.4, durationSec * 1.2))

    const overtoneGain = this.audioCtx.createGain()
    overtoneGain.gain.value = 0.14

    osc.connect(filter)
    overtone.connect(overtoneGain)
    overtoneGain.connect(filter)
    filter.connect(noteGain)
    noteGain.connect(this.masterGain)

    osc.start(now)
    overtone.start(now)
    const stopTime = now + Math.max(0.45, durationSec * 1.25)
    osc.stop(stopTime)
    overtone.stop(stopTime)
  }
}
