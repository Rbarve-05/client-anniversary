interface MaskingTapeProps {
  className?: string
  rotation?: number
  variant?: 'wide' | 'strip'
}

/**
 * Translucent cream masking tape with torn paper edges.
 */
export function MaskingTape({
  className = '',
  rotation = -2,
  variant = 'wide',
}: MaskingTapeProps) {
  const sizeClass = variant === 'wide' ? 'h-8 w-28 sm:h-9 sm:w-36' : 'h-6 w-20 sm:h-7 sm:w-24'

  return (
    <div
      aria-hidden="true"
      className={`masking-tape-surface pointer-events-none select-none ${sizeClass} ${className}`}
      style={{ transform: `rotate(${rotation}deg)` }}
    />
  )
}
