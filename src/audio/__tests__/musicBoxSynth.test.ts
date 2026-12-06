import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest'
import { RomanticAudioEngine } from '../musicBoxSynth'

describe('RomanticAudioEngine', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it('starts cleanly even when Web Audio API is absent in headless environments', async () => {
    const engine = new RomanticAudioEngine()
    const started = await engine.play()
    expect(started).toBe(true)
    engine.pause()
    engine.destroy()
  })

  it('falls back to Web Audio synth when customAudioUrl is not an audio file', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        headers: new Headers({ 'content-type': 'text/html' }),
      }),
    )

    const engine = new RomanticAudioEngine('/music/ek-ladki-ko-dekha.mp3')
    const started = await engine.play()
    expect(started).toBe(true)
    engine.pause()
    engine.destroy()
  })

  it('plays custom HTMLAudioElement when an audio file is reachable', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        headers: new Headers({ 'content-type': 'audio/mpeg' }),
      }),
    )

    const playAudio = vi.fn().mockResolvedValue(undefined)
    const pauseAudio = vi.fn()
    const mockAudioInstance = {
      loop: false,
      volume: 1,
      src: '/music/ek-ladki-ko-dekha.mp3',
      play: playAudio,
      pause: pauseAudio,
    }
    vi.stubGlobal('Audio', vi.fn(() => mockAudioInstance))

    const engine = new RomanticAudioEngine('/music/ek-ladki-ko-dekha.mp3')
    const started = await engine.play()
    expect(started).toBe(true)
    expect(playAudio).toHaveBeenCalledTimes(1)

    engine.setMuted(true)
    expect(mockAudioInstance.volume).toBe(0)

    engine.pause()
    expect(pauseAudio).toHaveBeenCalledTimes(1)
    engine.destroy()
  })

  it('plays, mutes, pauses, and destroys using Web Audio API when available', async () => {
    const connect = vi.fn()
    const start = vi.fn()
    const stop = vi.fn()
    const setValueAtTime = vi.fn()
    const exponentialRampToValueAtTime = vi.fn()
    const setTargetAtTime = vi.fn()

    const mockGain = {
      gain: { value: 0, setValueAtTime, exponentialRampToValueAtTime, setTargetAtTime },
      connect,
    }
    const mockFilter = {
      type: 'lowpass',
      frequency: { setValueAtTime },
      Q: { setValueAtTime },
      connect,
    }
    const mockOsc = {
      type: 'triangle',
      frequency: { setValueAtTime },
      connect,
      start,
      stop,
    }

    const mockCtx = {
      state: 'suspended',
      currentTime: 0,
      destination: {},
      resume: vi.fn().mockResolvedValue(undefined),
      suspend: vi.fn().mockResolvedValue(undefined),
      close: vi.fn().mockResolvedValue(undefined),
      createGain: vi.fn(() => mockGain),
      createBiquadFilter: vi.fn(() => mockFilter),
      createOscillator: vi.fn(() => mockOsc),
    }

    vi.stubGlobal('AudioContext', vi.fn(() => mockCtx))

    const engine = new RomanticAudioEngine()
    const started = await engine.play()
    expect(started).toBe(true)
    expect(mockCtx.resume).toHaveBeenCalledTimes(1)
    expect(start).toHaveBeenCalled()

    engine.setMuted(true)
    expect(setTargetAtTime).toHaveBeenCalledWith(0, 0, 0.05)

    engine.setMuted(false)
    expect(setTargetAtTime).toHaveBeenCalledWith(0.16, 0, 0.05)

    // Advance timer to schedule next waltz note
    vi.advanceTimersByTime(1000)

    mockCtx.state = 'running'
    engine.pause()
    expect(mockCtx.suspend).toHaveBeenCalledTimes(1)

    engine.destroy()
    expect(mockCtx.close).toHaveBeenCalledTimes(1)
  })
})
