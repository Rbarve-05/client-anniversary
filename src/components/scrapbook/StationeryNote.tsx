import type { ReactNode } from 'react'

interface StationeryNoteProps {
  children: ReactNode
  className?: string
  rotation?: number
}

/**
 * Tactile ivory stationery note card with soft paper fold sheen.
 */
export function StationeryNote({
  children,
  className = '',
  rotation = 0,
}: StationeryNoteProps) {
  return (
    <div
      className={`stationery-sheet relative border border-[#e7dcc9]/80 ${className}`}
      style={rotation ? { transform: `rotate(${rotation}deg)` } : undefined}
    >
      {children}
    </div>
  )
}
