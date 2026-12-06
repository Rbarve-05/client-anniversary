import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, MapPin, X } from 'lucide-react'
import type { MemoryCategory, ScrapbookPhotoItem } from '../../data/scrapbookData'
import { GinghamHeartSticker } from '../scrapbook/GinghamHeartSticker'
import { MaskingTape } from '../scrapbook/MaskingTape'
import { PolaroidPhoto } from '../scrapbook/PolaroidPhoto'
import { StationeryNote } from '../scrapbook/StationeryNote'

interface ScrapbookGalleryProps {
  photos: ScrapbookPhotoItem[]
}

const FILTER_TABS: ReadonlyArray<{ id: MemoryCategory; label: string }> = [
  { id: 'all', label: 'All Memories' },
  { id: 'firsts', label: 'Our Firsts' },
  { id: 'adventures', label: 'Adventures' },
  { id: 'mornings', label: 'Quiet Mornings' },
]

/**
 * Polaroid collage gallery with kraft-paper filter tabs and tactile lightbox viewer.
 */
export function ScrapbookGallery({ photos }: ScrapbookGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<MemoryCategory>('all')
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const prefersReducedMotion = useReducedMotion()

  const filteredPhotos =
    activeCategory === 'all'
      ? photos
      : photos.filter((photo) => photo.category === activeCategory)

  const selectedPhoto =
    selectedIndex !== null ? filteredPhotos[selectedIndex] ?? null : null

  useEffect(() => {
    if (selectedIndex === null) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null)
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length,
        )
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredPhotos.length) % filteredPhotos.length,
        )
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedIndex, filteredPhotos.length])

  const handleCategoryChange = (category: MemoryCategory) => {
    setActiveCategory(category)
    setSelectedIndex(null)
  }

  return (
    <section
      id="gallery"
      aria-label="Scrapbook Gallery"
      className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="relative mb-10 text-center">
        <span className="font-typewriter text-xs tracking-[0.22em] text-[#8a7564] uppercase">
          Chapter II · Collected Polaroids
        </span>
        <h2 className="font-serif-vintage mt-2 text-3xl font-semibold text-[#2a221d] sm:text-4xl">
          Snapshots We Kept Close
        </h2>
        <p className="font-handwriting mx-auto mt-2 max-w-lg text-xl text-[#5e4e42]">
          Click any Polaroid to turn it over and read the memory tucked behind it.
        </p>

        {/* Hand-cut kraft filter tabs */}
        <div
          role="group"
          aria-label="Filter Polaroid memories"
          className="mt-7 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeCategory === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleCategoryChange(tab.id)}
                aria-pressed={isActive}
                className={`cursor-pointer rounded-sm border px-4 py-1.5 font-handwriting text-xl transition-all ${
                  isActive
                    ? 'border-[#b92b27] bg-[#b92b27] text-[#fdf9f2] shadow-[0_4px_10px_rgba(185,43,39,0.25)]'
                    : 'kraft-paper border-[#ccb79a] text-[#45372d] hover:-translate-y-0.5 hover:border-[#b92b27]/60'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Organic staggered Polaroid collage */}
      <div className="relative grid grid-cols-1 justify-items-center gap-x-8 gap-y-12 pt-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredPhotos.map((photo, index) => (
          <motion.div
            key={photo.id}
            layout={!prefersReducedMotion}
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: index * 0.06 }}
            className={`relative flex justify-center ${
              index % 2 === 1 ? 'lg:translate-y-6' : ''
            }`}
          >
            {index === 1 ? (
              <GinghamHeartSticker
                rotation={14}
                size="sm"
                className="absolute -right-4 -bottom-4 z-30"
              />
            ) : null}
            {index === 4 ? (
              <GinghamHeartSticker
                rotation={-10}
                size="sm"
                className="absolute -top-4 -left-4 z-30"
              />
            ) : null}

            <PolaroidPhoto
              src={photo.src}
              alt={photo.alt}
              caption={photo.caption}
              date={photo.date}
              rotation={photo.rotation}
              attachment={photo.attachment}
              onClick={() => setSelectedIndex(index)}
              ariaLabel={`View memory: ${photo.caption}`}
              size="md"
            />
          </motion.div>
        ))}
      </div>

      {/* Tactile Polaroid Lightbox Dialog */}
      <AnimatePresence>
        {selectedPhoto ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Memory Polaroid Viewer"
            initial={prefersReducedMotion ? undefined : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#281e17]/65 p-4"
          >
            <motion.div
              initial={prefersReducedMotion ? undefined : { scale: 0.94, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { scale: 0.95, y: 12 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto"
            >
              <StationeryNote className="relative grid gap-6 p-5 sm:grid-cols-[1.05fr_1fr] sm:p-8">
                <MaskingTape
                  variant="wide"
                  rotation={-2}
                  className="absolute -top-4 left-1/2 -translate-x-1/2"
                />

                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Close viewer"
                  className="absolute top-3 right-3 z-20 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#d6c5ad] bg-[#faf3e6] text-[#4c3e33] transition-colors hover:border-[#b92b27] hover:text-[#b92b27]"
                >
                  <X className="h-4 w-4" />
                </button>

                {/* Full Polaroid print */}
                <div className="bg-[#fcfaf5] p-3 pb-6 shadow-[0_8px_20px_rgba(52,37,25,0.16)] ring-1 ring-[#e2d6c3]">
                  <img
                    src={selectedPhoto.src}
                    alt={selectedPhoto.alt}
                    className="aspect-square w-full object-cover"
                  />
                  <p className="font-handwriting mt-3 text-center text-2xl text-[#2c221b]">
                    {selectedPhoto.caption}
                  </p>
                </div>

                {/* Handwritten story & metadata */}
                <div className="flex flex-col justify-between pt-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-[#7c6a5b]">
                      <span className="font-typewriter uppercase">{selectedPhoto.date}</span>
                      <span className="inline-flex items-center gap-1 font-serif-vintage text-sm italic">
                        <MapPin className="h-3.5 w-3.5 text-[#b92b27]" aria-hidden="true" />
                        {selectedPhoto.location}
                      </span>
                    </div>

                    <h3 className="font-script mt-3 text-2xl leading-relaxed text-[#2a211b]">
                      {selectedPhoto.caption}
                    </h3>

                    <p className="font-serif-vintage mt-4 text-lg leading-relaxed text-[#3e3229]">
                      {selectedPhoto.story}
                    </p>
                  </div>

                  {/* Lightbox navigation */}
                  <div className="mt-6 flex items-center justify-between border-t border-dashed border-[#d8c8b1] pt-4">
                    <button
                      type="button"
                      aria-label="Previous memory"
                      onClick={() =>
                        setSelectedIndex((prev) =>
                          prev === null
                            ? 0
                            : (prev - 1 + filteredPhotos.length) % filteredPhotos.length,
                        )
                      }
                      className="inline-flex cursor-pointer items-center gap-1 rounded-sm border border-[#d6c4aa] bg-[#f8f0e2] px-3 py-1.5 font-handwriting text-lg text-[#45372d] hover:border-[#b92b27] hover:text-[#b92b27]"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      <span>Previous</span>
                    </button>

                    <span className="font-typewriter text-xs text-[#837263]">
                      {(selectedIndex ?? 0) + 1} / {filteredPhotos.length}
                    </span>

                    <button
                      type="button"
                      aria-label="Next memory"
                      onClick={() =>
                        setSelectedIndex((prev) =>
                          prev === null ? 0 : (prev + 1) % filteredPhotos.length,
                        )
                      }
                      className="inline-flex cursor-pointer items-center gap-1 rounded-sm border border-[#d6c4aa] bg-[#f8f0e2] px-3 py-1.5 font-handwriting text-lg text-[#45372d] hover:border-[#b92b27] hover:text-[#b92b27]"
                    >
                      <span>Next</span>
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </StationeryNote>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  )
}
