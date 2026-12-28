import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Printer, X } from 'lucide-react'
import { EASE_OUT_EXPO } from '../lib/motion'
import {
  EARLIER_PROJECTS,
  EDUCATION,
  FEATURED_PROJECTS,
  JOURNEY_ROLES,
  PROFILE,
  SKILL_GROUPS,
} from '../data/portfolio'

interface ResumeModalProps {
  open: boolean
  onClose: () => void
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) {
      dialog.showModal()
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      aria-label={`${PROFILE.name} Résumé`}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden border-0 bg-transparent p-0 backdrop:bg-transparent"
    >
      <AnimatePresence onExitComplete={() => dialogRef.current?.close()}>
        {open ? (
          <>
            <motion.div
              key="resume-backdrop"
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 bg-night/55 backdrop-blur-xs"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            />
            <div className="pointer-events-none fixed inset-0 flex items-center justify-center p-3 sm:p-6">
              <motion.div
                key="resume-sheet"
                id="printable-resume"
                data-lenis-prevent
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, y: 12 }}
                transition={{ duration: 0.38, ease: EASE_OUT_EXPO }}
                className="pointer-events-auto relative max-h-[90dvh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-3xl bg-surface p-6 text-ink shadow-[0_40px_90px_-30px_rgba(17,17,17,0.55)] sm:p-10"
              >
                {/* Controls */}
                <div className="mb-6 flex items-center justify-between border-b border-line pb-4 print:hidden">
                  <span className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
                    Curriculum Vitae
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-ink px-3.5 py-1.5 text-xs font-medium text-canvas transition-colors hover:bg-ink/85"
                    >
                      <Printer className="size-3.5" /> Print / Save PDF
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      aria-label="Close résumé"
                      className="grid size-8 cursor-pointer place-items-center rounded-full border border-line text-ink hover:bg-slate-wash"
                    >
                      <X className="size-4" />
                    </button>
                  </div>
                </div>

                {/* Header */}
                <div className="text-center">
                  <h2 className="font-tight text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
                    {PROFILE.name}
                  </h2>
                  <p className="mt-1.5 text-xs text-ink-soft sm:text-sm">
                    {PROFILE.phone} · {PROFILE.email} · {PROFILE.location}
                  </p>
                </div>

                {/* Summary */}
                <div className="mt-6">
                  <h3 className="font-tight border-b border-ink/15 pb-1 text-xs font-semibold tracking-[0.14em] text-ink uppercase">
                    Professional Summary
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-ink-soft">
                    {PROFILE.summary}
                  </p>
                </div>

                {/* Experience */}
                <div className="mt-6">
                  <h3 className="font-tight border-b border-ink/15 pb-1 text-xs font-semibold tracking-[0.14em] text-ink uppercase">
                    Professional Experience
                  </h3>
                  <div className="mt-3 space-y-4">
                    {[...JOURNEY_ROLES].reverse().map((role) => (
                      <div key={role.id}>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="font-tight text-sm font-semibold text-ink">
                            {role.company}{' '}
                            <span className="font-normal text-muted">· {role.mode}</span>
                          </p>
                          <span className="font-mono text-[11px] text-muted">
                            {role.period}
                          </span>
                        </div>
                        <p className="text-xs font-medium text-accent italic">
                          {role.title}
                        </p>
                        <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[13px] leading-relaxed text-ink-soft">
                          {role.lines.map((line) => (
                            <li key={line}>{line}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Projects */}
                <div className="mt-6">
                  <h3 className="font-tight border-b border-ink/15 pb-1 text-xs font-semibold tracking-[0.14em] text-ink uppercase">
                    Key Projects
                  </h3>
                  <div className="mt-3 space-y-3">
                    {FEATURED_PROJECTS.map((p) => (
                      <div key={p.id}>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="text-sm font-semibold text-ink">
                            {p.name}{' '}
                            <span className="text-xs font-normal text-muted">
                              | {p.tags.join(', ')}
                            </span>
                          </p>
                          <span className="font-mono text-[11px] text-muted">
                            {p.period}
                          </span>
                        </div>
                        <p className="mt-1 text-[13px] leading-relaxed text-ink-soft">
                          {p.description}
                        </p>
                        {p.links.length > 0 ? (
                          <p className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-[11.5px]">
                            {p.links.map((link) => (
                              <a
                                key={link.href}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-medium text-accent underline decoration-accent/30 underline-offset-2 hover:decoration-accent"
                              >
                                {link.label}
                              </a>
                            ))}
                          </p>
                        ) : null}
                      </div>
                    ))}
                    {[EARLIER_PROJECTS[0], EARLIER_PROJECTS[1], EARLIER_PROJECTS[2]].map((ep) => (
                      <div key={ep.id}>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="text-sm font-semibold text-ink">
                            {ep.name}{' '}
                            <span className="text-xs font-normal text-muted">
                              | {ep.tags.join(', ')}
                            </span>
                          </p>
                          <span className="font-mono text-[11px] text-muted">
                            {ep.year}
                          </span>
                        </div>
                        <p className="mt-1 text-[13px] leading-relaxed text-ink-soft">
                          {ep.summary}
                        </p>
                        {ep.links && ep.links.length > 0 ? (
                          <p className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-[11.5px]">
                            {ep.links.map((link) => (
                              <a
                                key={link.href}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-medium text-accent underline decoration-accent/30 underline-offset-2 hover:decoration-accent"
                              >
                                {link.label}
                              </a>
                            ))}
                          </p>
                        ) : null}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Skills */}
                <div className="mt-6">
                  <h3 className="font-tight border-b border-ink/15 pb-1 text-xs font-semibold tracking-[0.14em] text-ink uppercase">
                    Technical Skills
                  </h3>
                  <div className="mt-2.5 space-y-1.5 text-[13px] text-ink-soft">
                    {SKILL_GROUPS.map((g) => (
                      <p key={g.category}>
                        <span className="font-semibold text-ink">{g.category}: </span>
                        {g.items.join(', ')}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Education */}
                <div className="mt-6">
                  <h3 className="font-tight border-b border-ink/15 pb-1 text-xs font-semibold tracking-[0.14em] text-ink uppercase">
                    Education
                  </h3>
                  <div className="mt-2.5 space-y-2">
                    {EDUCATION.map((edu) => (
                      <div
                        key={edu.institution}
                        className="flex flex-wrap items-baseline justify-between gap-2 text-[13px]"
                      >
                        <div>
                          <span className="font-semibold text-ink">{edu.institution}</span>{' '}
                          <span className="text-ink-soft">
                            — {edu.degree} ({edu.score})
                          </span>
                        </div>
                        <span className="font-mono text-[11px] text-muted">
                          {edu.period}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </>
        ) : null}
      </AnimatePresence>
    </dialog>
  )
}
