import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { EASE_OUT_EXPO } from '../lib/motion'
import {
  JOURNEY_ROLES,
  PHONE_FINISHES,
  PROFILE,
  type JourneyRole,
} from '../data/portfolio'
import { LockScreen, SCREEN_MAP, StatusBar } from './DeviceScreens'

interface PhoneJourneyProps {
  onOpenResume: () => void
}

function DynamicIsland({ role, open }: { role: JourneyRole | null; open: boolean }) {
  return (
    <motion.div
      aria-hidden="true"
      animate={{
        width: open && role ? 168 : 76,
        height: open && role ? 40 : 22,
        borderRadius: 24,
      }}
      transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
      className="absolute top-2.5 left-1/2 z-40 flex -translate-x-1/2 items-center overflow-hidden bg-black text-white shadow-[0_6px_16px_rgba(0,0,0,0.35)]"
    >
      <AnimatePresence mode="wait">
        {open && role ? (
          <motion.div
            key={role.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, delay: 0.08 }}
            className="flex w-full items-center gap-2 px-2"
          >
            {role.icon ? (
              <img
                src={role.icon}
                alt=""
                className="size-6 shrink-0 rounded-full bg-white object-cover"
              />
            ) : (
              <span
                className="font-tight grid size-6 shrink-0 place-items-center rounded-full text-[10px] font-bold text-white"
                style={{ backgroundColor: role.accent }}
              >
                {role.shortCompany[0]}
              </span>
            )}
            <span className="min-w-0 truncate text-[10px] leading-tight">
              <span className="block text-[8px] text-white/55">
                {role.current ? 'Current role' : 'Milestone'}
              </span>
              <span className="font-medium">{role.shortCompany}</span>
            </span>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.div>
  )
}

function RoleDetails({ role }: { role: JourneyRole }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={role.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -16 }}
        transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <h3 className="font-tight text-xl leading-tight font-semibold tracking-[-0.03em] text-ink lg:text-[2.15rem]">
            {role.title}
          </h3>
        </div>
        <p className="mt-1.5 flex flex-wrap items-center gap-2.5 text-sm font-semibold lg:mt-2 lg:text-base">
          <span style={{ color: role.accent }}>{role.company}</span>
          {role.current ? (
            <span className="font-tight rounded-full bg-accent px-2.5 py-0.5 text-[0.625rem] font-semibold tracking-[0.16em] text-white uppercase">
              Now
            </span>
          ) : (
            <span className="rounded-full bg-slate-wash px-2 py-0.5 text-[0.65rem] font-medium text-muted">
              {role.mode}
            </span>
          )}
        </p>

        <ul className="mt-3 hidden space-y-2.5 lg:mt-5 lg:block">
          {role.lines.map((line) => (
            <li
              key={line}
              className="flex items-start gap-3 text-[0.98rem] leading-relaxed text-ink-soft"
            >
              <span
                aria-hidden="true"
                className="mt-2.5 size-1.5 shrink-0 rotate-45"
                style={{ backgroundColor: role.accent }}
              />
              <span>{line}</span>
            </li>
          ))}
        </ul>

        <p className="mt-2 line-clamp-2 text-[0.825rem] leading-relaxed text-ink-soft lg:hidden">
          {role.lines[0]}
        </p>

        <ul className="mt-4 hidden flex-wrap gap-1.5 lg:flex">
          {role.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-ink/[0.08] bg-surface px-2.5 py-1 text-[11px] font-medium text-muted"
            >
              {tag}
            </li>
          ))}
        </ul>

        {role.links && role.links.length > 0 ? (
          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 lg:mt-5 lg:justify-start">
            {role.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group font-tight inline-flex items-center gap-1.5 text-[0.875rem] font-medium text-accent transition-opacity hover:opacity-80"
              >
                {link.icon ? (
                  <img
                    src={link.icon}
                    alt=""
                    width={16}
                    height={16}
                    className="size-4 rounded-[4px] border border-ink/[0.08] bg-white object-cover"
                  />
                ) : null}
                <span>{link.label}</span>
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
      </motion.div>
    </AnimatePresence>
  )
}

export function PhoneJourney({ onOpenResume }: PhoneJourneyProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const shouldReduceMotion = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(-1)
  const [islandOpen, setIslandOpen] = useState(false)
  const timerRef = useRef<number | undefined>(undefined)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 75,
    damping: 24,
    mass: 0.6,
  })

  // Map scroll progress into chapter index (-1 = hero/lock screen, 0..2 = roles)
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    let next = -1
    if (latest >= 0.72) next = 2
    else if (latest >= 0.43) next = 1
    else if (latest >= 0.15) next = 0
    if (next !== activeIndex) {
      setActiveIndex(next)
    }
  })

  // Pop Dynamic Island briefly on role transition
  useEffect(() => {
    window.clearTimeout(timerRef.current)
    if (activeIndex >= 0) {
      setIslandOpen(true)
      timerRef.current = window.setTimeout(() => setIslandOpen(false), 1800)
    } else {
      setIslandOpen(false)
    }
    return () => window.clearTimeout(timerRef.current)
  }, [activeIndex])

  // Hero text fades gently up & out as you scroll into the device showcase
  const heroOpacity = useTransform(smoothProgress, [0, 0.12], [1, 0])
  const heroY = useTransform(smoothProgress, [0, 0.14], [0, -56])

  // Device peeks cleanly from the bottom (~32svh) on intro, then glides to center
  const deviceY = useTransform(
    smoothProgress,
    [0, 0.14, 1],
    shouldReduceMotion ? ['0svh', '0svh', '0svh'] : ['32svh', '0svh', '0svh'],
  )
  const deviceScale = useTransform(
    smoothProgress,
    [0, 0.14, 0.92, 1],
    shouldReduceMotion ? [1, 1, 1, 1] : [0.95, 1, 1, 0.98],
  )
  const rotateY = useTransform(
    smoothProgress,
    [0, 0.22, 0.48, 0.74, 1],
    shouldReduceMotion ? [0, 0, 0, 0, 0] : [0, -11, 11, -7, 0],
  )
  const rotateX = useTransform(
    smoothProgress,
    [0, 0.2, 0.6, 1],
    shouldReduceMotion ? [0, 0, 0, 0] : [6, 2, -2, 0],
  )
  const sheenX = useTransform(rotateY, [-12, 12], [-100, 320])
  const shadowScaleX = useTransform(rotateY, [-12, 0, 12], [0.82, 1, 0.82])

  const activeRole = activeIndex >= 0 ? JOURNEY_ROLES[activeIndex] : null
  const ScreenComponent = activeRole ? SCREEN_MAP[activeRole.screen] : null
  const finishColor = activeRole ? PHONE_FINISHES[activeRole.screen] : PHONE_FINISHES.intro

  const jumpToChapter = (idx: number) => {
    const el = containerRef.current
    if (!el) return
    const targets = [0.02, 0.28, 0.56, 0.84]
    const targetFrac = targets[idx + 1] ?? 0
    const scrollable = el.offsetHeight - window.innerHeight
    const top = el.offsetTop + scrollable * targetFrac
    window.scrollTo({ top, behavior: 'smooth' })
  }

  return (
    <section id="journey" aria-labelledby="journey-title">
      <h1 className="sr-only">
        {PROFILE.name}, {PROFILE.role}
      </h1>
      <h2 id="journey-title" className="sr-only">
        Journey: experience across Flutter, real-time systems, and full-stack software
      </h2>

      <div ref={containerRef} className="relative" style={{ height: '480svh' }}>
        <div className="sticky top-16 flex h-[calc(100svh-4rem)] items-center overflow-hidden">
          {/* Opening Editorial Hero */}
          <motion.div
            style={{ opacity: heroOpacity, y: heroY }}
            className="pointer-events-none absolute inset-x-0 top-[6%] z-20 px-4 text-center lg:top-[8%]"
          >
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05, ease: EASE_OUT_EXPO }}
              className="font-tight text-[0.95rem] font-medium text-ink-soft md:text-lg"
            >
              {PROFILE.name}
            </motion.p>

            <p
              aria-hidden="true"
              className="font-tight mt-1 text-[clamp(2.85rem,9.8vw,7.75rem)] leading-[0.92] font-semibold tracking-[-0.055em] text-ink"
            >
              <span className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  className="block"
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.85, delay: 0.12, ease: EASE_OUT_EXPO }}
                >
                  {PROFILE.headline}
                </motion.span>
              </span>
            </p>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3, ease: EASE_OUT_EXPO }}
              className="font-tight mx-auto mt-3.5 max-w-[22rem] text-[1rem] leading-snug font-medium tracking-[-0.01em] text-balance text-muted md:mt-5 md:max-w-none md:text-[1.3rem]"
            >
              {PROFILE.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.42, ease: EASE_OUT_EXPO }}
              className="pointer-events-auto mt-5 flex items-center justify-center gap-6 text-[0.95rem] md:mt-6 md:text-base"
            >
              <a
                href="#work"
                className="group inline-flex items-center gap-1 font-medium text-accent transition-opacity hover:opacity-80"
              >
                See the work
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                >
                  ›
                </span>
              </a>
              <button
                type="button"
                onClick={onOpenResume}
                className="group inline-flex cursor-pointer items-center gap-1 font-medium text-accent transition-opacity hover:opacity-80"
              >
                Résumé
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-y-0.5"
                >
                  ↓
                </span>
              </button>
            </motion.div>
          </motion.div>

          {/* Sticky 3-column Stage */}
          <div className="relative mx-auto flex h-full w-full max-w-6xl flex-col justify-center gap-3 px-4 py-4 sm:px-6 lg:grid lg:h-auto lg:grid-cols-12 lg:items-center lg:gap-8 lg:px-10 lg:py-0">
            {/* Left Column: Chapter Index & Year */}
            <div className="hidden lg:order-1 lg:col-span-4 lg:flex lg:flex-col lg:justify-center">
              <AnimatePresence mode="wait">
                {activeRole ? (
                  <motion.div
                    key={activeRole.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                  >
                    <p
                      className="font-tight text-sm font-medium tracking-[-0.01em]"
                      style={{ color: activeRole.accent }}
                    >
                      0{activeIndex + 1} / 0{JOURNEY_ROLES.length} · Experience
                    </p>
                    <p className="font-tight mt-2 text-[clamp(3.25rem,5vw,4.75rem)] leading-none font-semibold tracking-[-0.05em] text-ink">
                      {activeRole.yearLabel}
                    </p>
                    <p className="mt-2 font-mono text-xs tracking-wide text-muted uppercase">
                      {activeRole.period}
                    </p>
                    <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-ink/[0.08] bg-surface px-3.5 py-1.5 text-xs">
                      <span className="text-muted">{activeRole.metric.label}:</span>
                      <span className="font-semibold text-ink">
                        {activeRole.metric.value}
                      </span>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="intro-left"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0 }}
                    exit={{ opacity: 0 }}
                  />
                )}
              </AnimatePresence>
            </div>

            {/* Center Column: Metallic Titanium iPhone Frame */}
            <div className="relative order-1 flex w-full flex-col items-center lg:order-2 lg:col-span-4">
              {/* Mobile year pill */}
              <div className="flex h-8 items-end justify-center pb-1 lg:hidden">
                <AnimatePresence mode="wait">
                  {activeRole ? (
                    <motion.span
                      key={activeRole.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.3 }}
                      className="font-mono text-[11px] font-medium tracking-wider text-muted uppercase"
                    >
                      {activeRole.period}
                    </motion.span>
                  ) : null}
                </AnimatePresence>
              </div>

              <motion.div
                style={{ y: deviceY, scale: deviceScale }}
                className="relative w-full [perspective:1400px]"
              >
                <motion.div
                  style={{
                    rotateY,
                    rotateX,
                    transformStyle: 'preserve-3d',
                    // @ts-expect-error CSS custom property for titanium gradient transition
                    '--finish': finishColor,
                  }}
                  className="device-frame relative mx-auto aspect-[9/19.3] w-[min(17.5rem,62vw)] min-w-[14rem] rounded-[2.2rem] p-[3px] shadow-[0_60px_90px_-40px_rgba(17,17,17,0.52),inset_0_0_0_1px_rgba(255,255,255,0.28)] sm:w-[min(18rem,56vw)] lg:w-[min(19rem,calc((100svh-10.5rem)*9/19.3))] lg:min-w-[15rem] lg:rounded-[3.1rem]"
                >
                  {/* Side hardware buttons */}
                  <span
                    aria-hidden="true"
                    className="device-frame absolute top-[16%] -left-[3px] h-[4%] w-[3px] rounded-l-sm"
                  />
                  <span
                    aria-hidden="true"
                    className="device-frame absolute top-[23%] -left-[3px] h-[7%] w-[3px] rounded-l-sm"
                  />
                  <span
                    aria-hidden="true"
                    className="device-frame absolute top-[32%] -left-[3px] h-[7%] w-[3px] rounded-l-sm"
                  />
                  <span
                    aria-hidden="true"
                    className="device-frame absolute top-[26%] -right-[3px] h-[11%] w-[3px] rounded-r-sm"
                  />

                  <div className="h-full w-full rounded-[2.05rem] bg-black p-[5px] lg:rounded-[2.9rem] lg:p-[8px]">
                    <div
                      className={`relative h-full w-full overflow-hidden rounded-[1.75rem] lg:rounded-[2.45rem] ${
                        activeRole ? 'bg-canvas' : 'bg-black'
                      }`}
                    >
                      {/* Status Bar */}
                      <div className="absolute inset-x-0 top-0 z-30 h-9">
                        <StatusBar
                          tone={activeRole && activeRole.screen === 'starkin' ? 'dark' : 'light'}
                        />
                      </div>

                      {/* Dynamic Island */}
                      <DynamicIsland role={activeRole} open={islandOpen} />

                      {/* Animated Screen Views */}
                      <AnimatePresence mode="popLayout">
                        <motion.div
                          key={activeIndex}
                          className="absolute inset-0"
                          initial={activeIndex === -1 ? false : { y: '100%' }}
                          animate={{ y: '0%', scale: 1, opacity: 1 }}
                          exit={
                            activeIndex === -1
                              ? { y: '-100%' }
                              : { scale: 0.94, opacity: 0.35 }
                          }
                          transition={{ duration: 0.72, ease: EASE_OUT_EXPO }}
                        >
                          {ScreenComponent ? <ScreenComponent /> : <LockScreen />}
                        </motion.div>
                      </AnimatePresence>

                      {/* Diagonal glass sheen sweeping with device rotation */}
                      <motion.div
                        aria-hidden="true"
                        style={{ x: sheenX }}
                        className="pointer-events-none absolute -top-[20%] left-0 z-40 h-[140%] w-16 rotate-[15deg] bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.28)_50%,transparent)] will-change-transform"
                      />
                    </div>
                  </div>
                </motion.div>

                {/* Ground Shadow */}
                <motion.div
                  aria-hidden="true"
                  style={{ scaleX: shadowScaleX }}
                  className="mx-auto mt-2 h-5 w-[70%] bg-[radial-gradient(closest-side,rgba(17,17,17,0.25),transparent)] lg:mt-5 lg:h-7"
                />
              </motion.div>
            </div>

            {/* Right Column: Role Narrative */}
            <div className="order-2 min-h-[5.5rem] text-center lg:order-3 lg:col-span-4 lg:min-h-[14rem] lg:text-left">
              {activeRole ? <RoleDetails role={activeRole} /> : null}
            </div>
          </div>

          {/* Subtle right-edge chapter stepper dots */}
          <div
            aria-label="Journey chapters"
            className="hidden flex-col gap-2.5 lg:absolute lg:right-6 lg:top-1/2 lg:z-30 lg:flex lg:-translate-y-1/2"
          >
            {[-1, 0, 1, 2].map((idx) => {
              const isActive = activeIndex === idx
              const label = idx === -1 ? 'Intro' : JOURNEY_ROLES[idx].shortCompany
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => jumpToChapter(idx)}
                  aria-label={`Jump to ${label}`}
                  title={label}
                  className="group flex cursor-pointer items-center justify-end p-1"
                >
                  <span
                    className={`block rounded-full transition-all duration-300 ${
                      isActive
                        ? 'h-6 w-1.5 bg-accent'
                        : 'size-1.5 bg-ink/20 group-hover:bg-ink/50'
                    }`}
                  />
                </button>
              )
            })}
          </div>

          {/* Bottom scroll cue on hero frame */}
          <motion.div
            style={{ opacity: heroOpacity }}
            className="pointer-events-none absolute inset-x-0 bottom-5 z-30 flex justify-center"
          >
            <span className="rounded-full bg-canvas/85 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-muted uppercase backdrop-blur-sm">
              Scroll to explore ↓
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
