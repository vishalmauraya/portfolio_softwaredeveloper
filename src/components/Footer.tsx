import { Mail, Phone } from 'lucide-react'
import { PROFILE } from '../data/portfolio'

function LinkedinIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[18px]" fill="currentColor">
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.06 8.22C14.23 8.22 13.28 9.22 12.82 9.96V8.5H9.45C9.49 9.45 9.45 19.5 9.45 19.5H12.82V13.36C12.82 13.02 12.85 12.69 12.95 12.45C13.22 11.78 13.84 11.09 14.88 11.09C16.25 11.09 17.07 12.13 17.07 13.66V19.5H20.44V13.02Z" />
    </svg>
  )
}

function GithubIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[18px]" fill="currentColor">
      <path d="M12 2.2a9.9 9.9 0 0 0-3.13 19.3c.5.1.68-.21.68-.47v-1.7c-2.76.6-3.34-1.18-3.34-1.18-.45-1.15-1.1-1.46-1.1-1.46-.9-.62.07-.6.07-.6 1 .07 1.52 1.03 1.52 1.03.88 1.52 2.32 1.08 2.89.83.09-.64.35-1.08.63-1.33-2.2-.25-4.52-1.1-4.52-4.9 0-1.08.39-1.97 1.02-2.66-.1-.25-.44-1.26.1-2.63 0 0 .83-.27 2.73 1.02a9.4 9.4 0 0 1 4.97 0c1.9-1.29 2.73-1.02 2.73-1.02.54 1.37.2 2.38.1 2.63.64.7 1.02 1.58 1.02 2.66 0 3.8-2.32 4.65-4.54 4.89.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A9.9 9.9 0 0 0 12 2.2Z" />
    </svg>
  )
}

interface FooterProps {
  onOpenResume: () => void
}

export function Footer({ onOpenResume }: FooterProps) {
  return (
    <footer className="bg-night text-canvas">
      <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 md:px-10 md:py-20">
        <div className="flex flex-col gap-12 md:flex-row md:items-end md:justify-between">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              <li>
                <a
                  href="#top"
                  className="font-tight text-xl font-medium tracking-[-0.02em] text-canvas transition-opacity duration-200 hover:opacity-60 md:text-2xl"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#journey"
                  className="font-tight text-xl font-medium tracking-[-0.02em] text-canvas transition-opacity duration-200 hover:opacity-60 md:text-2xl"
                >
                  Journey
                </a>
              </li>
              <li>
                <a
                  href="#work"
                  className="font-tight text-xl font-medium tracking-[-0.02em] text-canvas transition-opacity duration-200 hover:opacity-60 md:text-2xl"
                >
                  Work
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="font-tight text-xl font-medium tracking-[-0.02em] text-canvas transition-opacity duration-200 hover:opacity-60 md:text-2xl"
                >
                  Contact
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="font-tight cursor-pointer text-xl font-medium tracking-[-0.02em] text-canvas transition-opacity duration-200 hover:opacity-60 md:text-2xl"
                >
                  Résumé
                </button>
              </li>
            </ul>
          </nav>

          <ul className="flex items-center gap-2">
            <li>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="grid size-11 place-items-center rounded-full border border-canvas/15 text-canvas/80 transition-colors duration-200 hover:border-canvas/40 hover:text-canvas"
              >
                <LinkedinIcon />
              </a>
            </li>
            <li>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="grid size-11 place-items-center rounded-full border border-canvas/15 text-canvas/80 transition-colors duration-200 hover:border-canvas/40 hover:text-canvas"
              >
                <GithubIcon />
              </a>
            </li>
            <li>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email"
                className="grid size-11 place-items-center rounded-full border border-canvas/15 text-canvas/80 transition-colors duration-200 hover:border-canvas/40 hover:text-canvas"
              >
                <Mail className="size-[18px]" strokeWidth={1.7} />
              </a>
            </li>
            <li>
              <a
                href={PROFILE.phoneHref}
                aria-label="Phone"
                className="grid size-11 place-items-center rounded-full border border-canvas/15 text-canvas/80 transition-colors duration-200 hover:border-canvas/40 hover:text-canvas"
              >
                <Phone className="size-[18px]" strokeWidth={1.7} />
              </a>
            </li>
          </ul>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-canvas/10 pt-8 text-xs text-canvas/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
          </p>
          <a
            href={`mailto:${PROFILE.email}`}
            className="transition-colors hover:text-canvas"
          >
            {PROFILE.email}
          </a>
        </div>
      </div>
    </footer>
  )
}
