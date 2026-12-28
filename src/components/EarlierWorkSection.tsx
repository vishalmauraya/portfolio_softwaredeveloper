import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, GraduationCap, X } from 'lucide-react'
import { EASE_OUT_EXPO, VIEWPORT_ONCE } from '../lib/motion'
import {
  EARLIER_PROJECTS,
  EDUCATION,
  SKILL_GROUPS,
  type EarlierProject,
} from '../data/portfolio'
import { EarlierProjectBanner } from './ProjectMockups'

function ProjectModal({
  project,
  onClose,
}: {
  project: EarlierProject | null
  onClose: () => void
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (project && !dialog.open) {
      dialog.showModal()
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [project])

  return (
    <dialog
      ref={dialogRef}
      aria-label={project?.name ?? 'Project preview'}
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
        {project ? (
          <>
            <motion.div
              key="backdrop"
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 bg-night/55 backdrop-blur-xs"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }}
            />
            <div className="pointer-events-none fixed inset-0 flex items-center justify-center p-4">
              <motion.div
                key="panel"
                data-lenis-prevent
                initial={{ opacity: 0, scale: 0.94, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 12 }}
                transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                className="pointer-events-auto relative max-h-[88dvh] w-full max-w-xl overflow-y-auto overscroll-contain rounded-3xl bg-canvas shadow-[0_40px_80px_-30px_rgba(17,17,17,0.5)]"
              >
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close preview"
                  className="absolute top-4 right-4 z-10 grid size-9 cursor-pointer place-items-center rounded-full border border-line bg-surface/90 text-ink backdrop-blur transition-transform hover:scale-105"
                >
                  <X className="size-4" />
                </button>

                <EarlierProjectBanner project={project} />

                <div className="p-6 md:p-8">
                  <p className="font-mono text-xs tracking-[0.16em] text-muted uppercase">
                    Project Archive · {project.year}
                  </p>
                  <h3 className="font-tight mt-1 text-3xl leading-tight font-semibold tracking-[-0.03em] text-ink md:text-4xl">
                    {project.name}
                  </h3>
                  <p className="mt-3 text-[0.98rem] leading-relaxed text-ink-soft">
                    {project.summary}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {project.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-soft"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 size-1.5 shrink-0 rotate-45 bg-accent"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full bg-accent-wash px-3 py-1 text-xs font-semibold text-accent"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                  {project.links && project.links.length > 0 ? (
                    <div className="mt-5 flex flex-wrap gap-4">
                      {project.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group font-tight inline-flex items-center gap-1 text-sm font-medium text-accent"
                        >
                          {link.label}
                          <span
                            aria-hidden="true"
                            className="transition-transform duration-300 group-hover:translate-x-0.5"
                          >
                            ›
                          </span>
                        </a>
                      ))}
                    </div>
                  ) : null}
                  {project.note ? (
                    <p className="mt-5 border-t border-line pt-4 text-xs text-muted">
                      {project.note}
                    </p>
                  ) : null}
                </div>
              </motion.div>
            </div>
          </>
        ) : null}
      </AnimatePresence>
    </dialog>
  )
}

export function EarlierWorkSection() {
  const [selected, setSelected] = useState<EarlierProject | null>(null)

  return (
    <section
      aria-labelledby="earlier-work-title"
      className="border-t border-ink/[0.07] py-20 md:py-32"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
          className="mb-12 md:mb-16"
        >
          <h3
            id="earlier-work-title"
            className="font-tight text-[clamp(2.2rem,4.5vw,3.5rem)] leading-[0.95] font-semibold tracking-[-0.045em] text-ink"
          >
            Earlier work &amp; stack.
          </h3>
          <p className="font-tight mt-4 max-w-lg text-[1.08rem] leading-snug font-medium tracking-[-0.01em] text-muted">
            Focused builds, system modules, and the core engineering toolkit behind every release.
          </p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Earlier project cards */}
          <ul className="flex flex-col gap-3 lg:col-span-5">
            {EARLIER_PROJECTS.map((project, i) => (
              <motion.li
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.6, delay: i * 0.06, ease: EASE_OUT_EXPO }}
              >
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  aria-haspopup="dialog"
                  className="group flex w-full cursor-pointer gap-4 rounded-2xl border border-ink/[0.07] bg-surface p-3.5 text-left transition-[transform,box-shadow] duration-500 hover:shadow-[0_12px_28px_-18px_rgba(0,0,0,0.18)] motion-safe:hover:-translate-y-1 sm:gap-5"
                >
                  <div
                    className={`relative flex aspect-square w-20 shrink-0 items-center justify-center self-start overflow-hidden rounded-xl sm:w-24 ${project.washClass}`}
                  >
                    <span className="font-tight text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                      {project.monogram}
                    </span>
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col py-0.5">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-tight text-lg leading-tight font-semibold tracking-[-0.025em] text-ink sm:text-[1.25rem]">
                        {project.name}
                      </h4>
                      <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-muted transition-[transform,color] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
                    </div>
                    <p className="mt-1.5 line-clamp-2 text-[13.5px] leading-relaxed text-ink-soft">
                      {project.summary}
                    </p>
                    <ul className="mt-auto flex flex-wrap gap-x-3 gap-y-1 pt-2.5 text-[11px] font-medium text-muted">
                      {project.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </div>
                </button>
              </motion.li>
            ))}
          </ul>

          {/* Right column: Technical Stack & Education editorial panel */}
          <div className="flex flex-col gap-5 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
              className="rounded-2xl border border-ink/[0.07] bg-surface p-6 md:p-7"
            >
              <p className="font-tight mb-5 text-sm font-medium text-accent">
                Technical Capabilities
              </p>
              <div className="divide-y divide-ink/[0.06]">
                {SKILL_GROUPS.map((group) => (
                  <div
                    key={group.category}
                    className="grid gap-2 py-3.5 first:pt-0 last:pb-0 sm:grid-cols-12 sm:items-baseline"
                  >
                    <span className="font-tight text-sm font-semibold text-ink sm:col-span-4">
                      {group.category}
                    </span>
                    <div className="flex flex-wrap gap-1.5 sm:col-span-8">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full bg-slate-wash px-2.5 py-1 text-xs font-medium text-ink-soft"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="rounded-2xl border border-ink/[0.07] bg-surface p-6 md:p-7"
            >
              <div className="mb-4 flex items-center gap-2 text-sm font-medium text-accent">
                <GraduationCap className="size-4" />
                <span className="font-tight">Education</span>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                {EDUCATION.map((edu) => (
                  <div key={edu.institution} className="space-y-1">
                    <p className="font-mono text-[11px] tracking-wide text-muted uppercase">
                      {edu.period} · {edu.location}
                    </p>
                    <h4 className="font-tight text-base font-semibold tracking-[-0.02em] text-ink">
                      {edu.institution}
                    </h4>
                    <p className="text-sm text-ink-soft">{edu.degree}</p>
                    <p className="inline-block rounded-full bg-accent-wash px-2.5 py-0.5 text-xs font-semibold text-accent">
                      {edu.score}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
