import { useEffect, useState } from 'react'
import { PROFILE } from '../data/portfolio'

interface HeaderProps {
  onOpenResume: () => void
}

export function Header({ onOpenResume }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? 'border-ink/[0.08] bg-canvas/95 md:bg-canvas/80 md:backdrop-blur-xl md:backdrop-saturate-150'
          : 'border-ink/[0.05] bg-canvas/95 md:bg-canvas/75 md:backdrop-blur-md'
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 md:px-10"
      >
        <a
          href="#top"
          aria-label={`${PROFILE.name}, back to top`}
          className="font-tight shrink-0 whitespace-nowrap rounded-sm text-[0.95rem] font-semibold tracking-[-0.02em] text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
        >
          {PROFILE.shortName}
          <span className="hidden font-medium text-muted sm:inline">
            {' '}
            · {PROFILE.role}
          </span>
        </a>

        <ul className="flex items-center gap-4 text-[0.8125rem] sm:gap-8">
          <li>
            <a
              href="#journey"
              className="rounded-sm text-ink/60 transition-colors duration-200 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              Journey
            </a>
          </li>
          <li>
            <a
              href="#work"
              className="rounded-sm text-ink/60 transition-colors duration-200 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              Work
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className="rounded-sm text-ink/60 transition-colors duration-200 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              Contact
            </a>
          </li>
          <li>
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex cursor-pointer items-center rounded-full bg-ink px-3.5 py-1.5 font-medium leading-none text-canvas transition-colors duration-200 hover:bg-ink/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              Résumé
            </button>
          </li>
        </ul>
      </nav>
    </header>
  )
}
