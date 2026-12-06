interface RedPaperClipProps {
  className?: string
  rotation?: number
}

/**
 * Vintage red enameled wire paper clip hooked over a Polaroid or stationery edge.
 */
export function RedPaperClip({ className = '', rotation = -6 }: RedPaperClipProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 34 74"
      className={`pointer-events-none select-none drop-shadow-[0_2px_3px_rgba(45,25,18,0.32)] ${className}`}
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      {/* Back wire shadow */}
      <path
        d="M11 22 L11 54 C11 63 23 63 23 54 L23 15 C23 5 8 5 8 15 L8 50 C8 56 17 56 17 50 L17 20"
        fill="none"
        stroke="#7a1618"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      {/* Main crimson enamel wire */}
      <path
        d="M11 22 L11 54 C11 63 23 63 23 54 L23 15 C23 5 8 5 8 15 L8 50 C8 56 17 56 17 50 L17 20"
        fill="none"
        stroke="#c92d32"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Specular wire highlight */}
      <path
        d="M10.4 23 L10.4 53 M22.4 16 L22.4 53"
        fill="none"
        stroke="#f38b8e"
        strokeWidth="0.8"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  )
}
