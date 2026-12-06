import { useEffect, useRef, useState } from 'react'
import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { RomanticAudioEngine } from '../../audio/musicBoxSynth'
import type { ScrapbookConfig } from '../../data/scrapbookData'

interface MusicPlayerProps {
  music: ScrapbookConfig['music']
}

/**
 * Vintage pressed-paper audio player tag.
 * Strictly begins playback only after explicit user interaction.
 */
export function MusicPlayer({ music }: MusicPlayerProps) {
  const engineRef = useRef<RomanticAudioEngine | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)

  useEffect(() => {
    const engine = new RomanticAudioEngine(music.customAudioUrl)
    engineRef.current = engine

    return () => {
      engine.destroy()
      engineRef.current = null
    }
  }, [music.customAudioUrl])

  const handleTogglePlay = async () => {
    const engine = engineRef.current
    if (!engine) return

    if (isPlaying) {
      engine.pause()
      setIsPlaying(false)
    } else {
      const started = await engine.play()
      setIsPlaying(started)
    }
  }

  const handleToggleMute = () => {
    const engine = engineRef.current
    const nextMuted = !isMuted
    setIsMuted(nextMuted)
    engine?.setMuted(nextMuted)
  }

  return (
    <aside
      aria-label="Background music controls"
      className="fixed right-3 bottom-3 z-40 sm:right-5 sm:bottom-5"
    >
      <div className="stationery-sheet flex items-center gap-2.5 rounded-sm border border-[#cfbda4] px-3 py-2 shadow-[0_8px_24px_rgba(52,35,23,0.22)]">
        <button
          type="button"
          onClick={() => void handleTogglePlay()}
          aria-pressed={isPlaying}
          aria-label={isPlaying ? 'Pause music' : 'Play our song'}
          className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#a92926] bg-[#b92b27] text-[#fdf9f2] shadow-xs transition-transform hover:scale-105 active:scale-95"
        >
          {isPlaying ? (
            <Pause className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Play className="h-4 w-4 translate-x-0.5" aria-hidden="true" />
          )}
        </button>

        <div className="hidden max-w-[230px] pr-1 sm:block">
          <div className="flex items-center gap-1.5">
            <Music
              className={`h-3.5 w-3.5 shrink-0 text-[#b92b27] ${isPlaying ? 'animate-pulse' : ''}`}
              aria-hidden="true"
            />
            <span
              title={music.title}
              className="truncate font-handwriting text-lg leading-none text-[#2c221b]"
            >
              {music.title}
            </span>
          </div>
          <p className="font-typewriter mt-0.5 truncate text-[10px] text-[#7c6a5b]">
            {isPlaying ? 'Playing · ' : 'Paused · '}
            {music.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={handleToggleMute}
          aria-label={isMuted ? 'Unmute music' : 'Mute music'}
          aria-pressed={isMuted}
          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-sm border border-[#d6c4aa] bg-[#f8f1e4] text-[#59493d] transition-colors hover:border-[#b92b27] hover:text-[#b92b27]"
        >
          {isMuted ? (
            <VolumeX className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Volume2 className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>
    </aside>
  )
}
