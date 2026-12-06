import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi, beforeEach } from 'vitest'
import App from '../App'
import { scrapbookData } from '../data/scrapbookData'

// Mock Web Audio engine so tests verify user-interaction gating cleanly without browser audio hardware
const mockPlay = vi.fn().mockResolvedValue(true)
const mockPause = vi.fn()
const mockSetMuted = vi.fn()
const mockDestroy = vi.fn()

vi.mock('../audio/musicBoxSynth', () => ({
  RomanticAudioEngine: vi.fn().mockImplementation(() => ({
    play: mockPlay,
    pause: mockPause,
    setMuted: mockSetMuted,
    destroy: mockDestroy,
  })),
}))

describe('Anniversary Scrapbook Experience', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('shows the opening handwritten note and enters the scrapbook on user action', async () => {
    const user = userEvent.setup()
    render(<App />)

    expect(screen.getByText(scrapbookData.openingNote.headline)).toBeInTheDocument()
    const openBtn = screen.getByRole('button', { name: /open your keepsake/i })
    expect(openBtn).toBeInTheDocument()

    // Music must not auto-start before user interaction
    expect(mockPlay).not.toHaveBeenCalled()

    await user.click(openBtn)

    // Main scrapbook sections become visible
    expect(await screen.findByRole('heading', { name: /a letter tucked just for you/i })).toBeInTheDocument()
  })

  it('opens and re-folds the interactive envelope love letter', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: /open your keepsake/i }))

    const unsealBtn = await screen.findByRole('button', { name: /unseal envelope/i })
    expect(screen.queryByText(scrapbookData.letter.salutation)).not.toBeInTheDocument()

    await user.click(unsealBtn)

    expect(await screen.findByText(scrapbookData.letter.salutation)).toBeInTheDocument()
    expect(screen.getByText(scrapbookData.letter.signature)).toBeInTheDocument()

    const foldBtn = screen.getByRole('button', { name: /fold letter back/i })
    await user.click(foldBtn)

    expect(await screen.findByRole('button', { name: /unseal envelope/i })).toBeInTheDocument()
  })

  it('filters Polaroid memories by category and opens the Polaroid lightbox', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: /open your keepsake/i }))

    const gallerySection = await screen.findByRole('region', { name: /scrapbook gallery/i })

    // All 6 photos initially rendered
    for (const photo of scrapbookData.photos) {
      expect(within(gallerySection).getByText(photo.caption)).toBeInTheDocument()
    }

    // Filter to "Firsts"
    await user.click(within(gallerySection).getByRole('button', { name: /^our firsts$/i }))
    expect(within(gallerySection).getByText('Caught in the sweetest rain')).toBeInTheDocument()
    expect(within(gallerySection).queryByText('Barefoot along the shoreline')).not.toBeInTheDocument()

    // Switch back to "All Memories" and open lightbox
    await user.click(within(gallerySection).getByRole('button', { name: /^all memories$/i }))
    const photoButton = within(gallerySection).getByRole('button', {
      name: /view memory: barefoot along the shoreline/i,
    })
    await user.click(photoButton)

    const dialog = await screen.findByRole('dialog', { name: /memory polaroid viewer/i })
    expect(within(dialog).getByText(scrapbookData.photos[0].story)).toBeInTheDocument()

    // Navigate to next memory inside lightbox
    await user.click(within(dialog).getByRole('button', { name: /next memory/i }))
    expect(await within(dialog).findByText(scrapbookData.photos[1].story)).toBeInTheDocument()

    // Close lightbox
    await user.click(within(dialog).getByRole('button', { name: /close viewer/i }))
    await waitFor(() => {
      expect(screen.queryByRole('dialog', { name: /memory polaroid viewer/i })).not.toBeInTheDocument()
    })
  })

  it('closes the Polaroid lightbox with the Escape key', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: /open your keepsake/i }))
    const gallerySection = await screen.findByRole('region', { name: /scrapbook gallery/i })

    await user.click(
      within(gallerySection).getByRole('button', {
        name: /view memory: barefoot along the shoreline/i,
      }),
    )
    expect(await screen.findByRole('dialog', { name: /memory polaroid viewer/i })).toBeInTheDocument()

    await user.keyboard('{Escape}')
    await waitFor(() => {
      expect(screen.queryByRole('dialog', { name: /memory polaroid viewer/i })).not.toBeInTheDocument()
    })
  })

  it('renders the relationship timeline and expands milestone margin notes', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: /open your keepsake/i }))

    const timelineSection = await screen.findByRole('region', { name: /relationship timeline/i })
    expect(within(timelineSection).getByText('The Day Everything Shifted')).toBeInTheDocument()
    expect(within(timelineSection).getByText('Happy Anniversary, My Forever')).toBeInTheDocument()

    const firstNoteToggle = within(timelineSection).getByRole('button', {
      name: /the day everything shifted/i,
    })
    await user.click(firstNoteToggle)
    expect(
      within(timelineSection).getByText(scrapbookData.timeline[0].marginNote),
    ).toBeInTheDocument()
  })

  it('reveals interactive reasons why he loves her and supports drawing a random note', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: /open your keepsake/i }))

    const reasonsSection = await screen.findByRole('region', { name: /reasons i love you/i })
    expect(within(reasonsSection).getByText(/0 of 8 notes opened/i)).toBeInTheDocument()

    const firstSlip = within(reasonsSection).getByRole('button', { name: /open note no\. 01/i })
    await user.click(firstSlip)

    expect(within(reasonsSection).getByText(scrapbookData.reasons[0].reason)).toBeInTheDocument()
    expect(within(reasonsSection).getByText(/1 of 8 notes opened/i)).toBeInTheDocument()

    const drawBtn = within(reasonsSection).getByRole('button', { name: /draw a note/i })
    await user.click(drawBtn)
    expect(within(reasonsSection).getByText(/drawn from the keepsake jar/i)).toBeInTheDocument()

    const revealAllBtn = within(reasonsSection).getByRole('button', { name: /reveal all notes/i })
    await user.click(revealAllBtn)
    expect(within(reasonsSection).getByText(/8 of 8 notes opened/i)).toBeInTheDocument()
  })

  it('unwraps the final anniversary surprise and voucher', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: /open your keepsake/i }))

    const surpriseSection = await screen.findByRole('region', { name: /anniversary surprise/i })
    const unwrapBtn = within(surpriseSection).getByRole('button', {
      name: /unwrap your surprise/i,
    })
    await user.click(unwrapBtn)

    expect(
      await within(surpriseSection).findByText(scrapbookData.surprise.revealedTitle),
    ).toBeInTheDocument()
    expect(
      within(surpriseSection).getByText(scrapbookData.surprise.voucherTitle),
    ).toBeInTheDocument()
  })

  it('toggles background music strictly on user click and supports muting', async () => {
    const user = userEvent.setup()
    render(<App />)

    expect(screen.getByText('Ek Ladki Ko Dekha To Aisa Laga')).toBeInTheDocument()
    const playBtn = screen.getByRole('button', { name: /play our song/i })
    expect(playBtn).toHaveAttribute('aria-pressed', 'false')
    expect(mockPlay).not.toHaveBeenCalled()

    await user.click(playBtn)
    expect(mockPlay).toHaveBeenCalledTimes(1)
    expect(screen.getByRole('button', { name: /pause music/i })).toHaveAttribute(
      'aria-pressed',
      'true',
    )

    const muteBtn = screen.getByRole('button', { name: /mute music/i })
    await user.click(muteBtn)
    expect(mockSetMuted).toHaveBeenCalledWith(true)

    await user.click(screen.getByRole('button', { name: /pause music/i }))
    expect(mockPause).toHaveBeenCalledTimes(1)
  })
})
