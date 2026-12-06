import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, Sparkles } from 'lucide-react'
import type { ScrapbookConfig } from '../../data/scrapbookData'
import { GinghamHeartSticker } from '../scrapbook/GinghamHeartSticker'
import { MaskingTape } from '../scrapbook/MaskingTape'
import { PolaroidPhoto } from '../scrapbook/PolaroidPhoto'
import { StationeryNote } from '../scrapbook/StationeryNote'

interface OpeningScreenProps {
  config: ScrapbookConfig
  hasEntered: boolean
  onEnter: () => void
}

/**
 * Opening cover screen faithful to the handmade crumpled-paper, taped-note,
 * paper-clipped Polaroids, and gingham heart sticker reference aesthetic.
 */
export function OpeningScreen({ config, hasEntered, onEnter }: OpeningScreenProps) {
  const prefersReducedMotion = useReducedMotion()
  const { openingNote, anniversaryLabel } = config

  return (
    <section
      aria-label="Opening Keepsake Cover"
      className="relative flex min-h-screen flex-col items-center justify-center px-4 py-16 sm:px-6 sm:py-20"
    >
      {/* Handwritten date stamp at top */}
      <motion.p
        initial={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="font-typewriter mb-8 text-center text-xs tracking-[0.22em] text-[#6d5d50] uppercase sm:mb-10 sm:text-sm"
      >
        {anniversaryLabel}
      </motion.p>

      {/* Hero Scrapbook Collage matching reference composition */}
      <div className="relative mx-auto flex w-full max-w-3xl flex-col items-center justify-center py-6 sm:py-10">
        {/* Left tilted Polaroid with red paper clip */}
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, x: -30, rotate: -14 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
          className="relative z-20 mb-4 self-start sm:absolute sm:-top-8 sm:left-4 sm:mb-0 md:left-6"
        >
          <PolaroidPhoto
            src={openingNote.leftPhoto.src}
            alt={openingNote.leftPhoto.alt}
            caption={openingNote.leftPhoto.caption}
            rotation={-8}
            attachment="clip"
            size="sm"
          />
        </motion.div>

        {/* Centerpiece taped ivory square stationery note */}
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.94, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.08, ease: 'easeOut' }}
          className="relative z-10 w-full max-w-[300px] sm:max-w-[380px] md:max-w-[410px]"
        >
          {/* Top masking tape */}
          <MaskingTape
            rotation={-1.5}
            variant="wide"
            className="absolute -top-4 left-1/2 z-30 -translate-x-1/2"
          />

          <StationeryNote className="flex aspect-square flex-col items-center justify-center px-7 py-10 text-center sm:px-10">
            {/* Gingham heart bottom-left */}
            <motion.div
              initial={prefersReducedMotion ? undefined : { scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="absolute -bottom-5 -left-5 z-20 sm:-bottom-6 sm:-left-7"
            >
              <GinghamHeartSticker rotation={-14} size="lg" />
            </motion.div>

            {/* Gingham heart top-right */}
            <motion.div
              initial={prefersReducedMotion ? undefined : { scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="absolute -top-4 -right-4 z-20 sm:-top-5 sm:-right-6"
            >
              <GinghamHeartSticker rotation={12} size="lg" />
            </motion.div>

            <motion.h1
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.35 }}
              className="font-script text-3xl leading-[1.65] text-[#231d19] sm:text-4xl md:text-[2.65rem]"
            >
              {openingNote.headline}
            </motion.h1>

            <motion.div
              initial={prefersReducedMotion ? undefined : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.65 }}
              className="my-3 h-px w-24 bg-[#b92b27]/45"
            />

            <motion.p
              initial={prefersReducedMotion ? undefined : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.75 }}
              className="font-serif-vintage max-w-[26ch] text-base leading-relaxed italic text-[#5c4e43] sm:text-lg"
            >
              {openingNote.subtitle}
            </motion.p>
          </StationeryNote>
        </motion.div>

        {/* Right tilted Polaroid with red paper clip */}
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, x: 30, rotate: 14 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: 'easeOut' }}
          className="relative z-20 mt-6 self-end sm:absolute sm:-bottom-10 sm:right-4 sm:mt-0 md:right-6"
        >
          <PolaroidPhoto
            src={openingNote.rightPhoto.src}
            alt={openingNote.rightPhoto.alt}
            caption={openingNote.rightPhoto.caption}
            rotation={7}
            attachment="clip"
            size="sm"
          />
        </motion.div>
      </div>

      {/* Tactile button to open the scrapbook */}
      <motion.div
        initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.85 }}
        className="mt-12 flex flex-col items-center gap-3 sm:mt-16"
      >
        <button
          type="button"
          onClick={onEnter}
          className="kraft-paper group relative inline-flex cursor-pointer items-center gap-2.5 rounded-sm border border-[#c7b398] px-7 py-3.5 text-lg font-medium text-[#2c221c] shadow-[0_6px_16px_rgba(62,43,28,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#b92b27]/60 hover:shadow-[0_10px_24px_rgba(62,43,28,0.22)] active:translate-y-0"
        >
          <Sparkles className="h-4 w-4 text-[#b92b27] transition-transform duration-300 group-hover:rotate-12" />
          <span className="font-handwriting text-2xl tracking-wide">
            {hasEntered ? 'Continue Reading' : openingNote.ctaLabel}
          </span>
          <ArrowDown className="h-4 w-4 text-[#6c5848] transition-transform duration-300 group-hover:translate-y-0.5" />
        </button>

        <p className="font-handwriting text-base text-[#6f5e50]">
          Tip: tap &ldquo;Play Our Song&rdquo; in the corner whenever you’d like music
        </p>
      </motion.div>
    </section>
  )
}
