import { useRef, useState } from 'react'
import { MotionConfig, motion, useReducedMotion } from 'framer-motion'
import { CrumpledPaperCanvas } from './components/scrapbook/CrumpledPaperCanvas'
import { AnniversarySurprise } from './components/sections/AnniversarySurprise'
import { EnvelopeLetterSection } from './components/sections/EnvelopeLetterSection'
import { MusicPlayer } from './components/sections/MusicPlayer'
import { OpeningScreen } from './components/sections/OpeningScreen'
import { ReasonsDeck } from './components/sections/ReasonsDeck'
import { RelationshipTimeline } from './components/sections/RelationshipTimeline'
import { ScrapbookGallery } from './components/sections/ScrapbookGallery'
import { ScrapbookNav } from './components/sections/ScrapbookNav'
import { scrapbookData } from './data/scrapbookData'

export function App() {
  const [hasEntered, setHasEntered] = useState(false)
  const contentRef = useRef<HTMLDivElement | null>(null)
  const prefersReducedMotion = useReducedMotion()

  const handleEnterScrapbook = () => {
    setHasEntered(true)
    window.requestAnimationFrame(() => {
      contentRef.current?.scrollIntoView?.({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      })
    })
  }

  return (
    <MotionConfig reducedMotion="user">
      <CrumpledPaperCanvas>
        <div id="top">
          <OpeningScreen
            config={scrapbookData}
            hasEntered={hasEntered}
            onEnter={handleEnterScrapbook}
          />
        </div>

        {hasEntered ? (
          <motion.div
            ref={contentRef}
            initial={prefersReducedMotion ? undefined : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <ScrapbookNav partnerName={scrapbookData.coupleNames.partnerName} />

            <main>
              <EnvelopeLetterSection letter={scrapbookData.letter} />

              <div className="mx-auto max-w-xs border-t border-dashed border-[#c8b59c]" />
              <ScrapbookGallery photos={scrapbookData.photos} />

              <div className="mx-auto max-w-xs border-t border-dashed border-[#c8b59c]" />
              <RelationshipTimeline milestones={scrapbookData.timeline} />

              <div className="mx-auto max-w-xs border-t border-dashed border-[#c8b59c]" />
              <ReasonsDeck reasons={scrapbookData.reasons} />

              <div className="mx-auto max-w-xs border-t border-dashed border-[#c8b59c]" />
              <AnniversarySurprise
                surprise={scrapbookData.surprise}
                partnerName={scrapbookData.coupleNames.partnerName}
                authorName={scrapbookData.coupleNames.authorName}
              />
            </main>

            <footer className="border-t border-[#dacbb4] bg-[#efe5d5]/70 px-4 py-6 text-center">
              <p className="font-handwriting text-xl text-[#5c4c3f]">
                Made by hand with love · {scrapbookData.anniversaryLabel}
              </p>
            </footer>
          </motion.div>
        ) : null}

        <MusicPlayer music={scrapbookData.music} />
      </CrumpledPaperCanvas>
    </MotionConfig>
  )
}

export default App
