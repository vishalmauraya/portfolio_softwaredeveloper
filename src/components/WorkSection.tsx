import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { EASE_OUT_EXPO, VIEWPORT_ONCE } from '../lib/motion'
import { FEATURED_PROJECTS, type FeaturedProject } from '../data/portfolio'
import { FeaturedPhoneTriplet } from './ProjectMockups'

function ParallaxPhones({ project }: { project: FeaturedProject }) {
  const ref = useRef<HTMLDivElement>(null)
  const shouldReduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const yLeft = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [38, -28],
  )
  const yCenter = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [64, -46],
  )
  const yRight = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [26, -22],
  )

  const screens = FeaturedPhoneTriplet({ id: project.id })
  const frameless = Boolean(project.framelessPhones)

  return (
    <div ref={ref} className="relative flex items-center justify-center py-10 md:py-14">
      <div
        aria-hidden="true"
        className={`${project.washClass} absolute inset-x-[3%] inset-y-[6%] -z-10 rounded-[2.25rem] md:rounded-[2.75rem]`}
      />
      <div className="flex items-center justify-center px-2">
        <motion.div
          style={{ y: yLeft, rotate: -3 }}
          className={
            frameless
              ? 'relative z-10 -mr-[8%] w-[clamp(7rem,14.5vw,11rem)]'
              : 'relative z-10 -mr-[10%] w-[clamp(6.8rem,14vw,10.75rem)] overflow-hidden rounded-[1.35rem] border-[4px] border-white bg-white shadow-[0_24px_48px_-24px_rgba(17,17,17,0.34)]'
          }
        >
          {screens[0]}
        </motion.div>

        <motion.div
          style={{ y: yCenter }}
          className={
            frameless
              ? 'relative z-20 w-[clamp(8.2rem,16.5vw,12.5rem)]'
              : 'relative z-20 w-[clamp(7.8rem,16vw,12rem)] overflow-hidden rounded-[1.5rem] border-[4px] border-white bg-white shadow-[0_32px_64px_-26px_rgba(17,17,17,0.42)]'
          }
        >
          {screens[1]}
        </motion.div>

        <motion.div
          style={{ y: yRight, rotate: 3 }}
          className={
            frameless
              ? 'relative z-10 -ml-[8%] w-[clamp(7rem,14.5vw,11rem)]'
              : 'relative z-10 -ml-[10%] w-[clamp(6.8rem,14vw,10.75rem)] overflow-hidden rounded-[1.35rem] border-[4px] border-white bg-white shadow-[0_24px_48px_-24px_rgba(17,17,17,0.34)]'
          }
        >
          {screens[2]}
        </motion.div>
      </div>
    </div>
  )
}

export function WorkSection() {
  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-20 py-24 md:py-36">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
          className="mb-14 md:mb-20"
        >
          <p className="font-tight mb-3 text-[0.95rem] font-medium text-accent md:text-base">
            Work
          </p>
          <h2
            id="work-title"
            className="font-tight text-[clamp(2.75rem,6.5vw,5.25rem)] leading-[0.95] font-semibold tracking-[-0.05em] text-ink"
          >
            Selected work.
          </h2>
          <p className="font-tight mt-5 max-w-xl text-[1.15rem] leading-snug font-medium tracking-[-0.01em] text-muted md:text-[1.35rem]">
            Real-time systems, mobile apps, and production platforms engineered from scratch.
          </p>
        </motion.div>

        <ul className="overflow-x-clip">
          {FEATURED_PROJECTS.map((project, idx) => {
            const reverse = idx % 2 === 1
            return (
              <li
                key={project.id}
                className="grid items-center gap-10 border-t border-ink/[0.07] py-16 first:border-t-0 md:grid-cols-12 md:gap-12 md:py-24"
              >
                <div className={`md:col-span-6 ${reverse ? 'md:order-2' : 'md:order-1'}`}>
                  <ParallaxPhones project={project} />
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.7, delay: 0.08, ease: EASE_OUT_EXPO }}
                  className={`md:col-span-6 ${reverse ? 'md:order-1' : 'md:order-2'}`}
                >
                  <p className="font-mono text-xs tracking-wider text-muted uppercase">
                    {project.period}
                  </p>
                  <div className="mt-2.5 flex items-center gap-3.5">
                    {project.icon ? (
                      <img
                        src={project.icon}
                        alt=""
                        width={48}
                        height={48}
                        className="size-11 shrink-0 rounded-xl border border-ink/[0.08] bg-white object-cover shadow-xs md:size-12"
                      />
                    ) : null}
                    <h3 className="font-tight text-[clamp(1.9rem,3.8vw,3.1rem)] leading-[0.98] font-semibold tracking-[-0.04em] text-ink">
                      {project.name}
                    </h3>
                  </div>
                  <p
                    className="font-tight mt-2.5 text-base font-medium md:text-lg"
                    style={{ color: project.badgeColor }}
                  >
                    {project.subtitle}
                  </p>

                  <p className="mt-5 max-w-lg text-[0.98rem] leading-relaxed text-ink-soft md:text-[1.03rem]">
                    {project.description}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-[0.92rem] leading-relaxed text-ink-soft"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 size-1.5 shrink-0 rotate-45"
                          style={{ backgroundColor: project.badgeColor }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-7 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-ink/[0.08] bg-surface px-3 py-1 text-xs font-medium text-ink-soft"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  {project.links.length > 0 ? (
                    <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5">
                      {project.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group font-tight inline-flex items-center gap-1.5 text-[0.95rem] font-medium text-accent transition-opacity hover:opacity-80"
                        >
                          {link.icon ? (
                            <img
                              src={link.icon}
                              alt=""
                              width={18}
                              height={18}
                              className="size-4.5 rounded-[5px] border border-ink/[0.08] bg-white object-cover"
                            />
                          ) : null}
                          <span>{link.label}</span>
                          <span
                            aria-hidden="true"
                            className="transition-transform duration-300 group-hover:translate-x-0.5"
                          >
                            ›
                          </span>
                          <span className="sr-only">(opens in a new tab)</span>
                        </a>
                      ))}
                    </div>
                  ) : null}
                </motion.div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
