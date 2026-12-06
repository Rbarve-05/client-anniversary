import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUp, Gift, Ticket } from 'lucide-react'
import type { ScrapbookConfig } from '../../data/scrapbookData'
import { GinghamHeartSticker } from '../scrapbook/GinghamHeartSticker'
import { MaskingTape } from '../scrapbook/MaskingTape'
import { StationeryNote } from '../scrapbook/StationeryNote'

interface AnniversarySurpriseProps {
  surprise: ScrapbookConfig['surprise']
  partnerName: string
  authorName: string
}

/**
 * Final anniversary surprise tucked into the back cover of the scrapbook,
 * revealing a heartfelt promise and perforated keepsake date voucher.
 */
export function AnniversarySurprise({
  surprise,
  partnerName,
  authorName,
}: AnniversarySurpriseProps) {
  const [isUnwrapped, setIsUnwrapped] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  const scrollToCover = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' })
  }

  return (
    <section
      id="surprise"
      aria-label="Anniversary Surprise"
      className="mx-auto max-w-3xl px-4 pt-16 pb-28 sm:px-6 sm:py-24"
    >
      <div className="mb-10 text-center">
        <span className="font-typewriter text-xs tracking-[0.22em] text-[#8a7564] uppercase">
          Final Chapter · Back Cover
        </span>
        <h2 className="font-serif-vintage mt-2 text-3xl font-semibold text-[#2a221d] sm:text-4xl">
          One Last Keepsake
        </h2>
      </div>

      <AnimatePresence mode="wait">
        {!isUnwrapped ? (
          <motion.div
            key="wrapped-surprise"
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.45 }}
            className="relative mx-auto max-w-xl"
          >
            <StationeryNote className="relative overflow-hidden border border-[#d6c2a5] px-6 py-12 text-center sm:px-10 sm:py-14">
              {/* Decorative red gingham ribbon cross */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-1/2 h-3 -translate-y-1/2 bg-[#b92b27]/20"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-1/2 w-3 -translate-x-1/2 bg-[#b92b27]/20"
              />

              <div className="relative z-10 flex flex-col items-center">
                <GinghamHeartSticker rotation={-4} size="lg" className="mb-4" />
                <h3 className="font-script text-2xl leading-relaxed text-[#2a211b] sm:text-3xl">
                  {surprise.teaserHeading}
                </h3>
                <p className="font-serif-vintage mt-3 max-w-md text-lg italic text-[#5f4f42]">
                  {surprise.teaserBody}
                </p>

                <button
                  type="button"
                  onClick={() => setIsUnwrapped(true)}
                  className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-sm border border-[#a92926] bg-[#b92b27] px-6 py-3 font-handwriting text-2xl text-[#fdf9f2] shadow-[0_8px_18px_rgba(155,36,32,0.28)] transition-all hover:-translate-y-0.5 hover:bg-[#a32421]"
                >
                  <Gift className="h-5 w-5" aria-hidden="true" />
                  <span>{surprise.buttonLabel}</span>
                </button>
              </div>
            </StationeryNote>
          </motion.div>
        ) : (
          <motion.div
            key="unwrapped-surprise"
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="relative"
          >
            <StationeryNote className="relative border border-[#d6c2a5] px-6 py-10 text-center sm:px-12 sm:py-14">
              <MaskingTape
                variant="wide"
                rotation={-2}
                className="absolute -top-4 left-1/2 -translate-x-1/2"
              />

              <GinghamHeartSticker
                rotation={-12}
                size="md"
                className="absolute -top-5 -left-4"
              />
              <GinghamHeartSticker
                rotation={14}
                size="md"
                className="absolute -right-4 -bottom-5"
              />

              <p className="font-typewriter text-xs tracking-widest text-[#b92b27] uppercase">
                Happy Anniversary, {partnerName}
              </p>

              <h3 className="font-script mt-3 text-3xl leading-relaxed text-[#261e19] sm:text-4xl">
                {surprise.revealedTitle}
              </h3>

              <p className="font-serif-vintage mx-auto mt-5 max-w-xl text-lg leading-[1.85] text-[#3a2f27] sm:text-xl">
                {surprise.revealedMessage}
              </p>

              {/* Perforated keepsake date voucher */}
              <div className="kraft-paper mx-auto mt-8 max-w-lg rounded-sm border-2 border-dashed border-[#b92b27]/65 p-5 shadow-sm sm:p-6">
                <div className="flex items-center justify-center gap-2 text-[#b92b27]">
                  <Ticket className="h-5 w-5" aria-hidden="true" />
                  <span className="font-typewriter text-xs tracking-widest uppercase">
                    {surprise.voucherTitle}
                  </span>
                </div>
                <p className="font-handwriting mt-2 text-2xl text-[#2a211b] sm:text-3xl">
                  {surprise.voucherDetails}
                </p>
                <p className="font-serif-vintage mt-2 text-sm italic text-[#635245]">
                  {surprise.voucherValid}
                </p>
              </div>

              <p className="font-script mt-8 text-2xl text-[#b92b27]">
                Always yours, {authorName}
              </p>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={scrollToCover}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-[#cbb79a] bg-[#f8f1e4] px-4 py-2 font-handwriting text-xl text-[#4a3b30] transition-colors hover:border-[#b92b27] hover:text-[#b92b27]"
                >
                  <ArrowUp className="h-4 w-4" aria-hidden="true" />
                  <span>Back to Top Cover</span>
                </button>
              </div>
            </StationeryNote>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
