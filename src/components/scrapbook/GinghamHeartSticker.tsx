import { useId } from 'react'

interface GinghamHeartStickerProps {
  className?: string
  rotation?: number
  size?: 'sm' | 'md' | 'lg'
}

const SIZE_MAP: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'h-10 w-10',
  md: 'h-14 w-14 sm:h-16 sm:w-16',
  lg: 'h-16 w-16 sm:h-20 sm:w-20',
}

/**
 * Die-cut red-and-white gingham fabric heart sticker with crisp paper edge shadow.
 */
export function GinghamHeartSticker({
  className = '',
  rotation = 8,
  size = 'md',
}: GinghamHeartStickerProps) {
  const rawId = useId()
  const patternId = `gingham-${rawId.replace(/:/g, '')}`

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 94"
      className={`pointer-events-none select-none drop-shadow-[0_4px_7px_rgba(62,36,28,0.25)] ${SIZE_MAP[size]} ${className}`}
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      <defs>
        <pattern
          id={patternId}
          width="14"
          height="14"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(8)"
        >
          <rect width="14" height="14" fill="#fbf7f2" />
          <rect width="7" height="14" fill="#c73936" fillOpacity="0.68" />
          <rect width="14" height="7" fill="#c73936" fillOpacity="0.68" />
          <rect width="7" height="7" fill="#9f2220" fillOpacity="0.45" />
        </pattern>
      </defs>
      {/* Subtle sticker paper rim */}
      <path
        d="M50 86 C48 84 10 56 10 29 C10 15 21 6 33 6 C41 6 47 10 50 16 C53 10 59 6 67 6 C79 6 90 15 90 29 C90 56 52 84 50 86 Z"
        fill="#faf5ed"
        stroke="#e6d9c8"
        strokeWidth="1.5"
      />
      {/* Gingham cloth fill */}
      <path
        d="M50 83 C47 80 13 54 13 29 C13 17 22 9 33 9 C41 9 47 14 50 20 C53 14 59 9 67 9 C78 9 87 17 87 29 C87 54 53 80 50 83 Z"
        fill={`url(#${patternId})`}
      />
      {/* Soft top fabric sheen */}
      <path
        d="M24 22 C26 16 33 13 38 15"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.45"
      />
    </svg>
  )
}
