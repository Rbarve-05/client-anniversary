import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Calendar, ChevronDown, MapPin } from 'lucide-react'
import type { TimelineMilestone } from '../../data/scrapbookData'
import { GinghamHeartSticker } from '../scrapbook/GinghamHeartSticker'
import { MaskingTape } from '../scrapbook/MaskingTape'
import { RedPaperClip } from '../scrapbook/RedPaperClip'
import { StationeryNote } from '../scrapbook/StationeryNote'

interface RelationshipTimelineProps {
  milestones: TimelineMilestone[]
}

/**
 * Stitched-ink scrapbook timeline displaying relationship milestones
 * with mini Polaroid thumbnails and expandable handwritten margin notes.
 */
export function RelationshipTimeline({ milestones }: RelationshipTimelineProps) {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({})
  const prefersReducedMotion = useReducedMotion()

  const toggleMilestone = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <section
      id="timeline"
      aria-label="Relationship Timeline"
      className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mb-12 text-center">
        <span className="font-typewriter text-xs tracking-[0.22em] text-[#8a7564] uppercase">
          Chapter III · How Our Story Unfolded
        </span>
        <h2 className="font-serif-vintage mt-2 text-3xl font-semibold text-[#2a221d] sm:text-4xl">
          Pages Along the Way
        </h2>
        <p className="font-handwriting mt-2 text-xl text-[#5e4e42]">
          Tap any milestone card to read the little margin note I scribbled beside it.
        </p>
      </div>

      <div className="relative">
        {/* Hand-stitched vertical ink thread */}
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-[21px] w-0.5 border-l-2 border-dashed border-[#b92b27]/45 sm:left-1/2 sm:-translate-x-1/2"
        />

        <ol className="space-y-12">
          {milestones.map((item, idx) => {
            const isLeft = idx % 2 === 0
            const isExpanded = Boolean(expandedIds[item.id])

            return (
              <motion.li
                key={item.id}
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
                className="relative pl-12 sm:grid sm:grid-cols-2 sm:items-center sm:gap-10 sm:pl-0"
              >
                {/* Ink node / gingham heart marker */}
                <div
                  aria-hidden="true"
                  className="absolute top-6 left-[10px] z-20 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#b92b27] bg-[#fcf7ee] shadow-xs sm:left-1/2 sm:-translate-x-1/2"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-[#b92b27]" />
                </div>

                {/* Spacer for alternating desktop layout */}
                {!isLeft ? <div className="hidden sm:block" /> : null}

                <div className={isLeft ? 'sm:pr-6' : 'sm:pl-6'}>
                  <StationeryNote
                    rotation={item.rotation * 0.45}
                    className="relative p-5 sm:p-6"
                  >
                    <MaskingTape
                      variant="strip"
                      rotation={isLeft ? -3 : 3}
                      className="absolute -top-3 left-6"
                    />

                    {idx === milestones.length - 1 ? (
                      <GinghamHeartSticker
                        rotation={12}
                        size="sm"
                        className="absolute -top-4 -right-3 z-20"
                      />
                    ) : null}

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                      {/* Mini clipped Polaroid thumbnail */}
                      <div className="relative w-24 shrink-0 self-start bg-[#fcfaf5] p-1.5 pb-4 shadow-md ring-1 ring-[#dfd3c0]">
                        <RedPaperClip className="absolute -top-3 left-2 h-7 w-4" />
                        <img
                          src={item.photoSrc}
                          alt={item.photoAlt}
                          loading="lazy"
                          className="aspect-square w-full object-cover"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#7c6a5b]">
                          <span className="inline-flex items-center gap-1 font-typewriter uppercase">
                            <Calendar className="h-3 w-3 text-[#b92b27]" aria-hidden="true" />
                            {item.date}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 font-serif-vintage text-sm italic">
                            <MapPin className="h-3 w-3 text-[#b92b27]" aria-hidden="true" />
                            {item.location}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleMilestone(item.id)}
                          aria-expanded={isExpanded}
                          className="mt-1.5 flex w-full cursor-pointer items-center justify-between gap-2 text-left"
                        >
                          <h3 className="font-serif-vintage text-2xl font-semibold text-[#2a221d]">
                            {item.title}
                          </h3>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-[#867160] transition-transform duration-200 ${
                              isExpanded ? 'rotate-180 text-[#b92b27]' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>

                        <p className="font-serif-vintage mt-2 text-base leading-relaxed text-[#43372e]">
                          {item.summary}
                        </p>

                        {isExpanded ? (
                          <motion.p
                            initial={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="font-handwriting mt-3 border-l-2 border-[#b92b27]/60 pl-3 text-xl text-[#b92b27]"
                          >
                            {item.marginNote}
                          </motion.p>
                        ) : null}
                      </div>
                    </div>
                  </StationeryNote>
                </div>
              </motion.li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
