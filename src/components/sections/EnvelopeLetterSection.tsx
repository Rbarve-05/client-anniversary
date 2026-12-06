import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Mail, RotateCcw } from 'lucide-react'
import type { ScrapbookConfig } from '../../data/scrapbookData'
import { GinghamHeartSticker } from '../scrapbook/GinghamHeartSticker'
import { MaskingTape } from '../scrapbook/MaskingTape'

interface EnvelopeLetterSectionProps {
  letter: ScrapbookConfig['letter']
}

/**
 * Interactive linen-cream envelope sealed with a gingham heart.
 * Unsealing reveals the handwritten love letter from the boyfriend's perspective.
 */
export function EnvelopeLetterSection({ letter }: EnvelopeLetterSectionProps) {
  const [isOpen, setIsOpen] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="letter"
      aria-label="Love Letter"
      className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mb-10 text-center">
        <span className="font-typewriter text-xs tracking-[0.22em] text-[#8a7564] uppercase">
          Chapter I · Handwritten Note
        </span>
        <h2 className="font-serif-vintage mt-2 text-3xl font-semibold text-[#2a221d] sm:text-4xl">
          A Letter Tucked Just For You
        </h2>
      </div>

      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div
            key="sealed-envelope"
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.45 }}
            className="relative mx-auto max-w-xl"
          >
            {/* Cream/kraft sealed envelope */}
            <div className="kraft-paper relative overflow-hidden rounded-sm border border-[#cbb79b] px-6 py-12 shadow-[0_14px_34px_-8px_rgba(58,40,25,0.25)] sm:px-12 sm:py-16">
              {/* Envelope flap geometric crease */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-32 border-b border-[#ccb89b]/80 bg-gradient-to-b from-[#f0e3cf]/85 to-[#e5d4bb]/65"
                style={{ clipPath: 'polygon(0 0, 100% 0, 50% 96%)' }}
              />

              {/* Vintage postage stamp top-right */}
              <div className="relative z-10 mb-8 flex items-start justify-between">
                <p className="font-typewriter text-[11px] tracking-widest text-[#766353] uppercase">
                  Air Mail · Keepsake
                </p>
                <div className="rotate-3 border-2 border-dashed border-[#b92b27]/65 bg-[#fbf6ec] px-2.5 py-1.5 text-center shadow-xs">
                  <p className="font-typewriter text-[10px] leading-tight tracking-wider text-[#b92b27]">
                    {letter.envelopeStamp}
                  </p>
                </div>
              </div>

              {/* Wax/Gingham heart seal & address */}
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="mb-3">
                  <GinghamHeartSticker rotation={-5} size="lg" />
                </div>

                <p className="font-script text-2xl text-[#2c221b] sm:text-3xl">
                  {letter.envelopeTo}
                </p>
                <p className="font-serif-vintage mt-2 text-base italic text-[#645447]">
                  Tap the seal to unfold the letter tucked inside.
                </p>

                <button
                  type="button"
                  onClick={() => setIsOpen(true)}
                  className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-sm border border-[#a92926] bg-[#b92b27] px-6 py-3 font-handwriting text-2xl text-[#fdf9f2] shadow-[0_6px_16px_rgba(140,34,30,0.3)] transition-all hover:-translate-y-0.5 hover:bg-[#a32421] active:translate-y-0"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Unseal Envelope</span>
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.article
            key="opened-letter"
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 24, rotate: -1 }}
            animate={{ opacity: 1, y: 0, rotate: -0.5 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lined-letter-paper relative mx-auto max-w-2xl border border-[#dfd0b8] px-6 py-10 sm:px-12 sm:py-14"
          >
            <MaskingTape
              variant="wide"
              rotation={-2}
              className="absolute -top-4 left-8"
            />
            <GinghamHeartSticker
              rotation={14}
              size="sm"
              className="absolute -top-4 right-6"
            />

            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#d9c9b0] pb-4">
              <p className="font-typewriter text-xs tracking-wider text-[#7e6d5e]">
                {letter.dateLine}
              </p>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-[#cfc0a9] bg-[#f7efe0] px-3 py-1 font-handwriting text-lg text-[#56473c] transition-colors hover:border-[#b92b27] hover:text-[#b92b27]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Fold Letter Back</span>
              </button>
            </div>

            <div className="space-y-6 text-[#2c231d]">
              <p className="font-script text-2xl text-[#261e19] sm:text-3xl">
                {letter.salutation}
              </p>

              {letter.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="font-serif-vintage text-lg leading-[1.9] text-[#352b24] sm:text-[1.24rem]"
                >
                  {paragraph}
                </p>
              ))}

              <div className="pt-4">
                <p className="font-serif-vintage text-lg italic text-[#594b40]">
                  {letter.closing}
                </p>
                <p className="font-script mt-2 text-2xl text-[#b92b27] sm:text-3xl">
                  {letter.signature}
                </p>
              </div>

              <p className="font-handwriting border-t border-dashed border-[#d4c3aa] pt-4 text-xl text-[#665649]">
                {letter.postscript}
              </p>
            </div>
          </motion.article>
        )}
      </AnimatePresence>
    </section>
  )
}
