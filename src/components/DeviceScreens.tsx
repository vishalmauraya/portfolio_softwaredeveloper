import { motion } from 'framer-motion'
import { Compass, Smartphone, Wifi } from 'lucide-react'
import { EASE_OUT_EXPO } from '../lib/motion'
import type { JourneyScreenKey } from '../data/portfolio'

function reveal(delay: number) {
  return {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.55, delay, ease: EASE_OUT_EXPO },
  }
}

export function StatusBar({ tone }: { tone: 'light' | 'dark' }) {
  const color = tone === 'light' ? 'text-white/90' : 'text-ink/85'
  const barBg = tone === 'light' ? 'bg-white/90' : 'bg-ink/85'
  const ringBorder = tone === 'light' ? 'border-white/60' : 'border-ink/50'
  return (
    <div className={`flex h-full items-center justify-between px-5 pt-1 text-[10px] font-semibold tracking-tight ${color}`}>
      <span>9:41</span>
      <div className="flex items-center gap-1.5">
        <div className="flex items-end gap-[1.5px]">
          <span className={`h-1.5 w-[2px] rounded-full ${barBg}`} />
          <span className={`h-2 w-[2px] rounded-full ${barBg}`} />
          <span className={`h-2.5 w-[2px] rounded-full ${barBg}`} />
          <span className={`h-3 w-[2px] rounded-full ${barBg}`} />
        </div>
        <Wifi className="size-3" strokeWidth={2.5} />
        <div className={`flex h-2.5 w-4.5 items-center rounded-[3px] border p-[1.5px] ${ringBorder}`}>
          <span className={`h-full w-[82%] rounded-[1.5px] ${barBg}`} />
        </div>
      </div>
    </div>
  )
}

const LOCK_NOTIFICATIONS = [
  {
    app: 'Starkin Solutions',
    when: 'now',
    body: 'Pravisto User & Partner live on Play Store',
    dot: 'bg-[#d94f1e]',
    tag: 'S',
    icon: '/images/pravisto-user-icon.webp',
  },
  {
    app: 'MetroMax Group',
    when: '10m',
    body: 'DriveQwest · Live sensor stream online (95%)',
    dot: 'bg-[#2f4636]',
    tag: 'M',
  },
  {
    app: 'Yatri Cabs',
    when: '1y',
    body: 'Rider & Driver apps live on Google Play',
    dot: 'bg-[#2d7a10]',
    tag: 'Y',
    icon: '/images/yatri-user-icon.webp',
  },
]

export function LockScreen({ wakeDelay = 0.2 }: { wakeDelay?: number }) {
  return (
    <div className="relative flex h-full flex-col items-center bg-[radial-gradient(ellipse_at_50%_20%,#30323a_0%,#141418_52%,#09090b_100%)] px-4 pt-12 pb-3 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-10 h-44 bg-[radial-gradient(circle_at_50%_40%,rgba(217,79,30,0.22),transparent_68%)]"
      />
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: wakeDelay, ease: EASE_OUT_EXPO }}
        className="relative z-10 text-center"
      >
        <p className="text-[10px] font-medium tracking-wide text-white/60">
          Lucknow · Ready to ship
        </p>
        <p className="font-tight mt-0.5 text-[42px] leading-none font-semibold tracking-[-0.04em]">
          09:41
        </p>
      </motion.div>

      <ul className="relative z-10 mt-6 flex w-full flex-col gap-2">
        {LOCK_NOTIFICATIONS.map((note, idx) => (
          <motion.li
            key={note.app}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.55,
              delay: wakeDelay + 0.14 + idx * 0.1,
              ease: EASE_OUT_EXPO,
            }}
            className="flex items-start gap-2 rounded-[14px] bg-white/[0.1] p-2.5 backdrop-blur-md ring-1 ring-white/[0.08]"
          >
            {note.icon ? (
              <img
                src={note.icon}
                alt=""
                className="size-6 shrink-0 rounded-lg bg-white object-cover"
              />
            ) : (
              <span
                className={`font-tight grid size-6 shrink-0 place-items-center rounded-lg text-[10px] font-bold text-white ${note.dot}`}
              >
                {note.tag}
              </span>
            )}
            <div className="min-w-0 flex-1">
              <p className="flex items-baseline justify-between text-[10px] font-semibold">
                <span className="truncate">{note.app}</span>
                <span className="ml-2 shrink-0 font-normal text-white/45">{note.when}</span>
              </p>
              <p className="mt-0.5 truncate text-[9.5px] leading-snug text-white/75">
                {note.body}
              </p>
            </div>
          </motion.li>
        ))}
      </ul>

      <div className="mt-auto flex w-full items-end justify-between px-3">
        <span className="grid size-7 place-items-center rounded-full bg-white/10">
          <Compass className="size-3.5 text-white/80" />
        </span>
        <span className="grid size-7 place-items-center rounded-full bg-white/10">
          <Smartphone className="size-3.5 text-white/80" />
        </span>
      </div>
      <span className="mt-2.5 h-1 w-20 rounded-full bg-white/80" />
    </div>
  )
}

function AarsaarScreen() {
  return (
    <div className="flex h-full flex-col bg-[#161a17] px-3 pt-11 pb-3.5 text-white">
      <motion.div {...reveal(0.05)} className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2 min-w-0">
          <img
            src="/images/yatri-user-icon.webp"
            alt=""
            className="size-6 shrink-0 rounded-lg bg-black object-cover"
          />
          <div className="min-w-0 leading-tight">
            <p className="font-tight truncate text-[12px] font-semibold">Yatri Cabs</p>
            <p className="truncate text-[8px] text-white/55">Rider &amp; Driver Partner</p>
          </div>
        </div>
        <span className="shrink-0 rounded-full bg-[#44b619]/20 px-2 py-0.5 text-[7.5px] font-semibold text-[#8df263]">
          LIVE
        </span>
      </motion.div>

      {/* Dual real Play Store screenshots: Yatri Cabs Rider + Driver Partner */}
      <div className="relative mt-3 grid flex-1 grid-cols-2 items-center gap-2">
        <motion.div
          initial={{ opacity: 0, y: 18, rotate: -2 }}
          animate={{ opacity: 1, y: 0, rotate: -2 }}
          transition={{ duration: 0.65, delay: 0.14, ease: EASE_OUT_EXPO }}
          className="flex flex-col items-center gap-1.5"
        >
          <div className="w-full overflow-hidden rounded-[12px] border border-white/15 bg-[#242424] shadow-[0_14px_28px_-12px_rgba(0,0,0,0.65)]">
            <img
              src="/images/yatri-user-3.webp"
              alt="Yatri Cabs Rider app booking home screen"
              className="block aspect-[9/19.2] w-full object-cover object-top"
            />
          </div>
          <span className="text-[7.5px] font-medium tracking-wide text-white/70">
            Rider App
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24, rotate: 2 }}
          animate={{ opacity: 1, y: 8, rotate: 2 }}
          transition={{ duration: 0.65, delay: 0.24, ease: EASE_OUT_EXPO }}
          className="flex flex-col items-center gap-1.5"
        >
          <div className="w-full overflow-hidden rounded-[12px] border border-white/15 bg-white shadow-[0_14px_28px_-12px_rgba(0,0,0,0.65)]">
            <img
              src="/images/yatri-driver-1.webp"
              alt="Yatri Cabs Driver Partner app login screen"
              className="block aspect-[9/19.2] w-full object-cover object-top"
            />
          </div>
          <span className="text-[7.5px] font-medium tracking-wide text-white/70">
            Driver Partner
          </span>
        </motion.div>
      </div>

      <motion.div
        {...reveal(0.42)}
        className="mt-2 grid grid-cols-2 gap-1.5 text-center"
      >
        <div className="flex items-center justify-center gap-1.5 rounded-xl bg-white/[0.08] px-2 py-1.5 ring-1 ring-white/[0.06]">
          <img
            src="/images/yatri-user-icon.webp"
            alt=""
            className="size-4 rounded-[4px] bg-black object-cover"
          />
          <span className="font-tight text-[8.5px] font-semibold text-white/90">
            Play Store
          </span>
        </div>
        <div className="flex items-center justify-center gap-1.5 rounded-xl bg-white/[0.08] px-2 py-1.5 ring-1 ring-white/[0.06]">
          <img
            src="/images/yatri-driver-icon.webp"
            alt=""
            className="size-4 rounded-[4px] bg-white object-cover"
          />
          <span className="font-tight text-[8.5px] font-semibold text-white/90">
            Driver App
          </span>
        </div>
      </motion.div>
    </div>
  )
}

function MetroMaxScreen() {
  return (
    <div className="relative h-full w-full bg-[#0a2347]">
      <img
        src="/images/driveqwest-hero.jpg"
        alt="DriveQwest trip detail screen with 95% safety score"
        className="h-full w-full object-cover object-top"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,transparent,rgba(10,35,71,0.92)_65%)] px-4 pt-10 pb-4 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[8.5px] font-semibold tracking-[0.14em] text-emerald-300 uppercase">
              Shipped App
            </p>
            <p className="font-tight text-[15px] leading-tight font-semibold">
              DriveQwest
            </p>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 text-[8px] font-semibold text-emerald-200 backdrop-blur-sm">
            <span className="animate-live-dot size-1.5 rounded-full bg-emerald-400" />
            LIVE
          </span>
        </div>
      </div>
    </div>
  )
}

function StarkinScreen() {
  const steps = [
    { label: 'Pravisto User · Play Store', done: true },
    { label: 'Pravisto Partner · Play Store', done: true },
    { label: 'LONO Digital Loan Flow', done: false },
  ]
  return (
    <div className="flex h-full flex-col gap-3 bg-[#fbfbfa] px-4 pt-11 pb-4 text-ink">
      <motion.div {...reveal(0.05)} className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img
            src="/images/pravisto-user-icon.webp"
            alt=""
            className="size-6 rounded-lg border border-ink/[0.08] bg-white object-cover"
          />
          <span className="font-tight text-[12px] font-semibold tracking-tight">
            Pravisto · LONO
          </span>
        </div>
        <span className="rounded-full bg-[#f6ece6] px-2 py-0.5 text-[8px] font-semibold text-[#d94f1e]">
          LIVE
        </span>
      </motion.div>

      <motion.div
        {...reveal(0.14)}
        className="rounded-2xl bg-ink p-3.5 text-canvas shadow-[0_14px_30px_-18px_rgba(20,20,20,0.45)]"
      >
        <p className="text-[8.5px] tracking-[0.14em] text-canvas/55 uppercase">
          Starkin Solutions
        </p>
        <p className="font-tight mt-1 text-[21px] leading-tight font-semibold tracking-[-0.04em]">
          Production Live
        </p>
        <div className="mt-3 flex items-center justify-between border-t border-canvas/10 pt-2.5 text-[8.5px] text-canvas/70">
          <span>PERN + Flutter</span>
          <span className="font-mono text-[#ff9369]">Play &amp; iOS</span>
        </div>
      </motion.div>

      <div className="flex flex-col gap-1.5">
        {steps.map((s, i) => (
          <motion.div
            key={s.label}
            {...reveal(0.32 + i * 0.1)}
            className="flex items-center justify-between rounded-xl bg-white px-3 py-2 text-[9.5px] ring-1 ring-ink/[0.06]"
          >
            <span className="truncate font-medium text-ink-soft">{s.label}</span>
            <span
              className={`ml-2 size-2 shrink-0 rounded-full ${
                s.done ? 'bg-emerald-500' : 'bg-[#d94f1e] animate-live-dot'
              }`}
            />
          </motion.div>
        ))}
      </div>

      <motion.div
        {...reveal(0.65)}
        className="mt-auto grid grid-cols-2 gap-1.5 text-center"
      >
        <div className="flex items-center justify-center gap-1.5 rounded-xl bg-[#f0f1f3] px-2 py-2">
          <img
            src="/images/pravisto-user-icon.webp"
            alt=""
            className="size-4.5 rounded-[4px] bg-white object-cover"
          />
          <span className="font-tight text-[9px] font-semibold text-ink">User App</span>
        </div>
        <div className="flex items-center justify-center gap-1.5 rounded-xl bg-[#f0f1f3] px-2 py-2">
          <img
            src="/images/pravisto-partner-icon.webp"
            alt=""
            className="size-4.5 rounded-[4px] bg-white object-cover"
          />
          <span className="font-tight text-[9px] font-semibold text-ink">Partner</span>
        </div>
      </motion.div>
    </div>
  )
}

export const SCREEN_MAP: Record<JourneyScreenKey, () => React.JSX.Element> = {
  aarsaar: AarsaarScreen,
  metromax: MetroMaxScreen,
  starkin: StarkinScreen,
}
