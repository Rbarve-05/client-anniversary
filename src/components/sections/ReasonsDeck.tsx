import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Coffee, Heart, Moon, Shuffle, Sparkles, Star } from 'lucide-react'
import type { ReasonNote } from '../../data/scrapbookData'
import { GinghamHeartSticker } from '../scrapbook/GinghamHeartSticker'
import { MaskingTape } from '../scrapbook/MaskingTape'
import { StationeryNote } from '../scrapbook/StationeryNote'

interface ReasonsDeckProps {
  reasons: ReasonNote[]
}

function DoodleIcon({ doodle }: { doodle: ReasonNote['doodle'] }) {
  const props = { className: 'h-4 w-4 text-[#b92b27]', 'aria-hidden': true as const }
  switch (doodle) {
    case 'coffee':
      return <Coffee {...props} />
    case 'moon':
      return <Moon {...props} />
    case 'star':
      return <Star {...props} />
    case 'sparkle':
      return <Sparkles {...props} />
    default:
      return <Heart {...props} />
  }
}

/**
 * Interactive keepsake slips revealing reasons why he loves her,
 * plus a "Draw a Note" jar spotlight experience.
 */
export function ReasonsDeck({ reasons }: ReasonsDeckProps) {
  const [openedIds, setOpenedIds] = useState<string[]>([])
  const [drawnNoteId, setDrawnNoteId] = useState<string | null>(null)
  const prefersReducedMotion = useReducedMotion()

  const toggleNote = (id: string) => {
    setOpenedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const handleDrawRandom = () => {
    const unopened = reasons.filter((r) => !openedIds.includes(r.id))
    const pool = unopened.length > 0 ? unopened : reasons
    const candidates = pool.filter((r) => r.id !== drawnNoteId)
    const pickFrom = candidates.length > 0 ? candidates : pool
    const picked = pickFrom[Math.floor(Math.random() * pickFrom.length)]
    if (!picked) return

    setDrawnNoteId(picked.id)
    setOpenedIds((prev) => (prev.includes(picked.id) ? prev : [...prev, picked.id]))
  }

  const handleRevealAll = () => {
    setOpenedIds(reasons.map((r) => r.id))
  }

  const drawnNote = reasons.find((r) => r.id === drawnNoteId) ?? null

  return (
    <section
      id="reasons"
      aria-label="Reasons I Love You"
      className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mb-10 text-center">
        <span className="font-typewriter text-xs tracking-[0.22em] text-[#8a7564] uppercase">
          Chapter IV · Keepsake Slips
        </span>
        <h2 className="font-serif-vintage mt-2 text-3xl font-semibold text-[#2a221d] sm:text-4xl">
          Little Reasons I Adore You
        </h2>
        <p className="font-handwriting mt-2 text-xl text-[#5e4e42]">
          Tap any folded slip to open it, or draw a surprise note from the jar.
        </p>

        {/* Action controls */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleDrawRandom}
            className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-[#a92926] bg-[#b92b27] px-5 py-2.5 font-handwriting text-xl text-[#fdf9f2] shadow-[0_6px_14px_rgba(160,36,32,0.26)] transition-all hover:-translate-y-0.5 hover:bg-[#a32421]"
          >
            <Shuffle className="h-4 w-4" aria-hidden="true" />
            <span>Draw a Note</span>
          </button>

          <button
            type="button"
            onClick={handleRevealAll}
            className="kraft-paper cursor-pointer rounded-sm border border-[#cbb79a] px-5 py-2.5 font-handwriting text-xl text-[#3b2f26] transition-all hover:-translate-y-0.5 hover:border-[#b92b27]/60"
          >
            Reveal All Notes
          </button>

          <span className="font-typewriter rounded-sm border border-dashed border-[#c9b79f] bg-[#faf4e8] px-3 py-2 text-xs text-[#6e5d50]">
            {openedIds.length} of {reasons.length} notes opened
          </span>
        </div>
      </div>

      {/* Spotlight card when user draws a random note */}
      <AnimatePresence mode="wait">
        {drawnNote ? (
          <motion.div
            key={drawnNote.id}
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: -12, rotate: -1 }}
            animate={{ opacity: 1, y: 0, rotate: 0.5 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
            transition={{ duration: 0.35 }}
            className="mx-auto mb-10 max-w-lg"
          >
            <StationeryNote className="relative border-2 border-[#d4bfa2] p-6 text-center sm:p-8">
              <MaskingTape
                variant="wide"
                rotation={1.5}
                className="absolute -top-4 left-1/2 -translate-x-1/2"
              />
              <GinghamHeartSticker
                rotation={-12}
                size="sm"
                className="absolute -top-3 -right-3"
              />
              <p className="font-typewriter text-[11px] tracking-widest text-[#b92b27] uppercase">
                Drawn from the keepsake jar · {drawnNote.number}
              </p>
              <h3 className="font-script mt-3 text-2xl text-[#2a211b]">
                {drawnNote.title}
              </h3>
              <p className="font-serif-vintage mt-3 text-lg leading-relaxed text-[#3a2f27]">
                {drawnNote.reason}
              </p>
            </StationeryNote>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Grid of folded paper slips */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {reasons.map((item) => {
          const isOpened = openedIds.includes(item.id)
          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => toggleNote(item.id)}
              aria-label={`Open note ${item.number}: ${item.title}`}
              aria-expanded={isOpened}
              whileHover={prefersReducedMotion ? undefined : { y: -4, rotate: 0 }}
              style={{ rotate: `${item.rotation}deg` }}
              className="group relative flex min-h-[190px] cursor-pointer flex-col justify-between text-left focus-visible:rounded-sm"
            >
              <StationeryNote
                className={`flex h-full w-full flex-col justify-between p-5 transition-colors duration-300 ${
                  isOpened ? 'bg-[#fcfaf5]' : 'kraft-paper'
                }`}
              >
                <MaskingTape
                  variant="strip"
                  rotation={item.rotation > 0 ? -4 : 4}
                  className="absolute -top-3 left-1/2 -translate-x-1/2"
                />

                <div className="flex items-center justify-between pt-1">
                  <span className="font-typewriter text-xs text-[#7c6a5b]">
                    {item.number}
                  </span>
                  <DoodleIcon doodle={item.doodle} />
                </div>

                {isOpened ? (
                  <motion.div
                    initial={prefersReducedMotion ? undefined : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="my-3"
                  >
                    <h3 className="font-handwriting text-2xl font-semibold text-[#b92b27]">
                      {item.title}
                    </h3>
                    <p className="font-serif-vintage mt-1.5 text-base leading-relaxed text-[#342922]">
                      {item.reason}
                    </p>
                  </motion.div>
                ) : (
                  <div className="my-4 text-center">
                    <p className="font-handwriting text-2xl text-[#2f251e]">
                      {item.title}
                    </p>
                    <p className="font-serif-vintage mt-1 text-sm italic text-[#6e5d50]">
                      Tap to unfold slip
                    </p>
                  </div>
                )}

                <span className="font-typewriter text-[10px] tracking-wider text-[#8e7c6d] uppercase">
                  {isOpened ? 'Tap to fold' : 'Kept for you'}
                </span>
              </StationeryNote>
            </motion.button>
          )
        })}
      </div>
    </section>
  )
}
