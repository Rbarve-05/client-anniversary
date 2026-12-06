import { motion, useReducedMotion } from 'framer-motion'
import { MaskingTape } from './MaskingTape'
import { RedPaperClip } from './RedPaperClip'

interface PolaroidPhotoProps {
  src: string
  alt: string
  caption: string
  date?: string
  rotation?: number
  attachment?: 'clip' | 'tape'
  onClick?: () => void
  ariaLabel?: string
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

const FRAME_SIZES: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'w-40 p-2 pb-6 sm:w-44 sm:p-2.5 sm:pb-7',
  md: 'w-52 p-2.5 pb-8 sm:w-60 sm:p-3 sm:pb-9',
  lg: 'w-64 p-3 pb-10 sm:w-72 sm:p-3.5 sm:pb-11',
}

/**
 * Vintage Polaroid print frame with crimson paper clip or masking tape and handwritten caption.
 */
export function PolaroidPhoto({
  src,
  alt,
  caption,
  date,
  rotation = -3,
  attachment = 'clip',
  onClick,
  ariaLabel,
  className = '',
  size = 'md',
}: PolaroidPhotoProps) {
  const prefersReducedMotion = useReducedMotion()

  const content = (
    <div
      className={`polaroid-shadow relative bg-[#fcfaf5] ring-1 ring-[#dfd3c0]/70 transition-shadow duration-300 ${FRAME_SIZES[size]} ${className}`}
    >
      {attachment === 'clip' ? (
        <RedPaperClip className="absolute -top-4 left-5 z-20 h-11 w-6 sm:-top-5 sm:h-12" rotation={-7} />
      ) : (
        <MaskingTape
          variant="strip"
          rotation={rotation > 0 ? -4 : 5}
          className="absolute -top-3 left-1/2 z-20 -translate-x-1/2"
        />
      )}

      <div className="relative aspect-square w-full overflow-hidden bg-[#e8dece]">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#6d4c2f]/10 via-transparent to-[#fff7e6]/15"
        />
      </div>

      <div className="mt-2.5 px-1 text-center sm:mt-3">
        <p className="font-handwriting text-lg leading-tight text-[#2d241e] sm:text-xl">
          {caption}
        </p>
        {date ? (
          <p className="font-typewriter mt-0.5 text-[10px] tracking-wider text-[#857466] uppercase">
            {date}
          </p>
        ) : null}
      </div>
    </div>
  )

  if (onClick) {
    return (
      <motion.button
        type="button"
        onClick={onClick}
        aria-label={ariaLabel ?? `View memory: ${caption}`}
        initial={prefersReducedMotion ? undefined : { rotate: rotation }}
        whileHover={
          prefersReducedMotion
            ? undefined
            : { rotate: rotation * 0.35, y: -6, scale: 1.02 }
        }
        whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="group cursor-pointer text-left focus-visible:rounded-sm"
        style={{ rotate: `${rotation}deg` }}
      >
        {content}
      </motion.button>
    )
  }

  return (
    <motion.div
      initial={prefersReducedMotion ? undefined : { rotate: rotation }}
      whileHover={prefersReducedMotion ? undefined : { rotate: rotation * 0.4, y: -4 }}
      transition={{ type: 'spring', stiffness: 240, damping: 22 }}
      style={{ rotate: `${rotation}deg` }}
    >
      {content}
    </motion.div>
  )
}
