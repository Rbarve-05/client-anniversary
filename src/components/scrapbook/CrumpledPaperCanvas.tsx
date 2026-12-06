import type { ReactNode } from 'react'

interface CrumpledPaperCanvasProps {
  children: ReactNode
  className?: string
}

/**
 * Full-bleed warm crumpled ivory paper surface with subtle tactile fiber texture.
 */
export function CrumpledPaperCanvas({ children, className = '' }: CrumpledPaperCanvasProps) {
  return (
    <div className={`crumpled-paper-bg relative min-h-screen w-full overflow-x-hidden ${className}`}>
      {/* Subtle organic paper-grain overlay */}
      <svg
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 h-full w-full opacity-[0.14] mix-blend-multiply"
      >
        <filter id="scrapbook-paper-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.68"
            numOctaves="4"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0.2" />
        </filter>
        <rect width="100%" height="100%" filter="url(#scrapbook-paper-grain)" />
      </svg>

      {/* Soft diagonal paper crease accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 opacity-45"
        style={{
          backgroundImage:
            'linear-gradient(118deg, transparent 22%, rgba(188,168,142,0.12) 23%, rgba(255,253,247,0.35) 24.5%, transparent 26%), linear-gradient(35deg, transparent 58%, rgba(182,162,136,0.1) 59.5%, rgba(255,253,247,0.3) 61%, transparent 62.5%)',
        }}
      />

      <div className="relative z-10">{children}</div>
    </div>
  )
}
