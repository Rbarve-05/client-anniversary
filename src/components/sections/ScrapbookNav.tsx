import { BookOpen } from 'lucide-react'

interface ScrapbookNavProps {
  partnerName: string
}

const NAV_ITEMS = [
  { href: '#letter', label: 'Love Letter' },
  { href: '#gallery', label: 'Polaroids' },
  { href: '#timeline', label: 'Our Story' },
  { href: '#reasons', label: 'Reasons' },
  { href: '#surprise', label: 'Surprise' },
] as const

/**
 * Hand-cut kraft-paper bookmark strip for jumping smoothly between scrapbook chapters.
 */
export function ScrapbookNav({ partnerName }: ScrapbookNavProps) {
  return (
    <nav
      aria-label="Scrapbook Chapters"
      className="sticky top-0 z-30 border-b border-[#d9cab3]/80 bg-[#f5eee1]/95 px-3 py-2.5 shadow-[0_3px_12px_rgba(68,49,33,0.08)]"
    >
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2">
        <a
          href="#top"
          className="inline-flex items-center gap-2 font-handwriting text-xl text-[#2d231c] transition-colors hover:text-[#b92b27]"
        >
          <BookOpen className="h-4 w-4 text-[#b92b27]" aria-hidden="true" />
          <span>For {partnerName}</span>
        </a>

        <ul className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="kraft-paper inline-block rounded-t-sm border border-[#d6c4aa] px-2.5 py-1 font-handwriting text-base text-[#3b2f26] transition-all hover:-translate-y-0.5 hover:border-[#b92b27]/60 hover:text-[#b92b27] sm:px-3.5 sm:text-lg"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
