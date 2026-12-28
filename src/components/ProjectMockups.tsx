import {
  Activity,
  CloudSun,
  Droplets,
  Gauge,
  ShieldCheck,
  Sun,
  Sunrise,
  Sunset,
  Wifi,
} from 'lucide-react'
import type { EarlierProject, FeaturedProject } from '../data/portfolio'

function MiniStatus({ dark = false }: { dark?: boolean }) {
  const c = dark ? 'text-white/75' : 'text-ink/70'
  return (
    <div className={`flex items-center justify-between px-3 pt-2 pb-1 text-[7px] font-semibold ${c}`}>
      <span>9:41</span>
      <span className="flex items-center gap-1">
        <Wifi className="size-2" strokeWidth={2.5} />
        <span
          className={`inline-block h-1.5 w-3 rounded-[2px] border ${
            dark ? 'border-white/50' : 'border-ink/40'
          }`}
        />
      </span>
    </div>
  )
}

export function FeaturedPhoneTriplet({ id }: { id: FeaturedProject['id'] }): React.JSX.Element[] {
  if (id === 'driver-quest') {
    return [
      // Left screen: Live sensor stream card
      <div key="dq-1" className="flex aspect-[9/19.2] w-full flex-col bg-[#0d1f3a] text-white">
        <MiniStatus dark />
        <div className="flex flex-1 flex-col gap-2 px-2.5 pt-2 pb-3">
          <p className="text-[7px] tracking-[0.14em] text-sky-300/85 uppercase">
            Live Stream
          </p>
          <p className="font-tight text-[13px] leading-tight font-semibold">
            Sensor Feed
          </p>
          <div className="rounded-xl bg-white/[0.08] p-2">
            <div className="flex items-center justify-between text-[7px] text-white/65">
              <span>Accel X/Y/Z</span>
              <Activity className="size-2.5 text-emerald-400" />
            </div>
            <svg viewBox="0 0 120 34" className="mt-1.5 h-8 w-full">
              <path
                d="M0 18 Q 14 4, 28 18 T 56 16 T 84 22 T 120 12"
                fill="none"
                stroke="#4ade80"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <div className="rounded-lg bg-white/[0.08] p-1.5">
              <p className="text-[6px] text-white/55 uppercase">Smooth</p>
              <p className="font-tight text-[11px] font-semibold">95%</p>
            </div>
            <div className="rounded-lg bg-white/[0.08] p-1.5">
              <p className="text-[6px] text-white/55 uppercase">Avg Speed</p>
              <p className="font-tight text-[11px] font-semibold">32.8</p>
            </div>
          </div>
          <div className="mt-auto rounded-lg bg-emerald-500/20 px-2 py-1.5 text-center text-[7px] font-medium text-emerald-200">
            C++ · Python Pipeline
          </div>
        </div>
      </div>,

      // Center hero screen: REAL DriveQwest app screenshot
      <img
        key="dq-2"
        src="/images/driveqwest-hero.jpg"
        alt="DriveQwest trip detail screen showing 95% driving safety score and score breakdown"
        loading="lazy"
        className="block aspect-[9/19.2] w-full object-cover object-top"
      />,

      // Right screen: Weekly trip insights
      <div key="dq-3" className="flex aspect-[9/19.2] w-full flex-col bg-[#fbfbfa] text-ink">
        <MiniStatus />
        <div className="flex flex-1 flex-col gap-2 px-2.5 pt-2 pb-3">
          <p className="text-[7px] font-medium tracking-wider text-muted uppercase">
            Weekly Report
          </p>
          <p className="font-tight text-[12px] font-semibold">Trip Insights</p>
          <div className="flex h-16 items-end gap-1 rounded-xl bg-sky-wash p-2">
            {[54, 72, 68, 86, 80, 95].map((h, i) => (
              <span
                key={i}
                className={`flex-1 rounded-[2px] ${i === 5 ? 'bg-[#1f4f8c]' : 'bg-[#1f4f8c]/35'}`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          {[
            { l: 'Braking', v: '0 events' },
            { l: 'Cornering', v: 'Smooth' },
            { l: 'Eco Cruise', v: '92%' },
          ].map((row) => (
            <div
              key={row.l}
              className="flex items-center justify-between rounded-lg bg-white px-2 py-1.5 text-[7px] ring-1 ring-ink/[0.06]"
            >
              <span className="text-ink-soft">{row.l}</span>
              <span className="font-semibold text-[#1f4f8c]">{row.v}</span>
            </div>
          ))}
          <div className="mt-auto flex items-center justify-center gap-1 text-[6.5px] text-muted">
            <ShieldCheck className="size-2.5 text-[#1f4f8c]" /> Riverpod Synced
          </div>
        </div>
      </div>,
    ]
  }

  if (id === 'lono-pravisto') {
    // Real Pravisto User & Partner Play Store screenshots (already framed in sleek iPhone bezels!)
    return [
      <img
        key="lp-1"
        src="/images/pravisto-user-3.webp"
        alt="Pravisto User app screen for booking verified Pujaris and Bhajantris"
        loading="lazy"
        className="block h-auto w-full drop-shadow-[0_22px_36px_rgba(20,20,20,0.22)]"
      />,
      <img
        key="lp-2"
        src="/images/pravisto-partner-2.webp"
        alt="Pravisto Partner app role selection screen for Pujari, Bhajantri, and Store partners"
        loading="lazy"
        className="block h-auto w-full rounded-[1.5rem] drop-shadow-[0_28px_46px_rgba(20,20,20,0.26)]"
      />,
      <img
        key="lp-3"
        src="/images/pravisto-user-1.webp"
        alt="Pravisto User app in-app Puja Samagri store delivery screen"
        loading="lazy"
        className="block h-auto w-full drop-shadow-[0_22px_36px_rgba(20,20,20,0.22)]"
      />,
    ]
  }

  // Real Yatri Cabs User & Driver Partner Play Store screenshots
  return [
    <img
      key="yc-1"
      src="/images/yatri-user-4.webp"
      alt="Yatri Cabs app car details and fare breakup screen for Lucknow"
      loading="lazy"
      className="block aspect-[9/19.2] w-full bg-[#242424] object-cover object-top"
    />,
    <img
      key="yc-2"
      src="/images/yatri-user-3.webp"
      alt="Yatri Cabs rider app booking home screen with outstation, local, and airport trips"
      loading="lazy"
      className="block aspect-[9/19.2] w-full bg-[#242424] object-cover object-top"
    />,
    <img
      key="yc-3"
      src="/images/yatri-driver-1.webp"
      alt="Yatri Cabs Driver Partner app login screen"
      loading="lazy"
      className="block aspect-[9/19.2] w-full bg-white object-cover object-top"
    />,
  ]
}

export function EarlierProjectBanner({ project }: { project: EarlierProject }) {
  if (project.id === 'weather-app') {
    return (
      <div className="flex items-center justify-between gap-4 bg-amber-wash px-6 py-8 md:px-8">
        <div>
          <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
            Lucknow · Live
          </p>
          <p className="font-tight mt-1 text-5xl font-semibold tracking-[-0.05em] text-ink">
            24°
          </p>
          <p className="mt-1 text-xs font-medium text-ink-soft">Clear & sunny</p>
          <div className="mt-4 flex flex-wrap gap-3 text-[11px] text-ink-soft">
            <span className="inline-flex items-center gap-1">
              <Droplets className="size-3.5 text-accent" /> 42% Humidity
            </span>
            <span className="inline-flex items-center gap-1">
              <Sunrise className="size-3.5 text-accent" /> 06:51
            </span>
            <span className="inline-flex items-center gap-1">
              <Sunset className="size-3.5 text-accent" /> 17:18
            </span>
          </div>
        </div>
        <div className="grid size-24 shrink-0 place-items-center rounded-3xl bg-white/80 shadow-sm">
          <CloudSun className="size-12 text-amber-500" strokeWidth={1.6} />
        </div>
      </div>
    )
  }

  if (project.id === 'facefit') {
    return (
      <div className="bg-rose-wash px-6 py-7 md:px-8">
        <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">
          <div className="min-w-0 flex-1">
            <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-rose-ink uppercase">
              Deep Learning · ResNet50
            </p>
            <p className="font-tight mt-1 text-2xl leading-tight font-semibold tracking-[-0.03em] text-ink md:text-3xl">
              Beauty &amp; Symmetry
            </p>
            <div className="mt-4 grid grid-cols-3 gap-2">
              <div className="rounded-xl bg-white/85 px-2.5 py-2 shadow-2xs">
                <p className="text-[9px] text-muted uppercase">MSE</p>
                <p className="font-tight text-sm font-semibold text-ink">0.2717</p>
              </div>
              <div className="rounded-xl bg-white/85 px-2.5 py-2 shadow-2xs">
                <p className="text-[9px] text-muted uppercase">RMSE</p>
                <p className="font-tight text-sm font-semibold text-ink">0.5213</p>
              </div>
              <div className="rounded-xl bg-white/85 px-2.5 py-2 shadow-2xs">
                <p className="text-[9px] text-muted uppercase">MAE</p>
                <p className="font-tight text-sm font-semibold text-ink">0.4355</p>
              </div>
            </div>
            <p className="mt-2.5 font-mono text-[9.5px] text-rose-ink/85">
              vs RandomForest baseline MSE 0.3737
            </p>
          </div>

          {/* 68-landmark geometric symmetry illustration */}
          <div className="grid size-28 shrink-0 place-items-center rounded-3xl bg-white/85 p-3 shadow-sm">
            <svg viewBox="0 0 100 110" className="size-full" aria-hidden="true">
              {/* Vertical symmetry axis */}
              <line
                x1="50"
                y1="6"
                x2="50"
                y2="104"
                stroke="#b8456a"
                strokeWidth="1.2"
                strokeDasharray="3 2.5"
                opacity="0.65"
              />
              {/* Face contour */}
              <path
                d="M18 40 C18 18, 34 10, 50 10 C66 10, 82 18, 82 40 C82 70, 68 98, 50 102 C32 98, 18 70, 18 40 Z"
                fill="none"
                stroke="#141414"
                strokeWidth="1.6"
                opacity="0.7"
              />
              {/* Horizontal ratio lines */}
              <line x1="26" y1="42" x2="74" y2="42" stroke="#b8456a" strokeWidth="1" opacity="0.55" />
              <line x1="36" y1="62" x2="64" y2="62" stroke="#b8456a" strokeWidth="1" opacity="0.55" />
              <line x1="35" y1="78" x2="65" y2="78" stroke="#b8456a" strokeWidth="1" opacity="0.55" />
              {/* Landmark nodes */}
              {[
                [30, 34], [38, 32], [62, 32], [70, 34],
                [31, 42], [41, 42], [59, 42], [69, 42],
                [50, 42], [50, 55], [44, 62], [50, 64], [56, 62],
                [38, 78], [50, 76], [62, 78], [50, 83], [50, 102],
                [21, 52], [79, 52], [28, 76], [72, 76],
              ].map(([cx, cy], i) => (
                <circle
                  key={i}
                  cx={cx}
                  cy={cy}
                  r="2.1"
                  fill={cx === 50 ? '#b8456a' : '#141414'}
                />
              ))}
            </svg>
          </div>
        </div>
      </div>
    )
  }

  if (project.id === 'drive-safe') {
    return (
      <div className="flex items-center justify-between gap-4 bg-slate-wash px-6 py-8 md:px-8">
        <div>
          <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
            Background Service · DriveQwest
          </p>
          <p className="font-tight mt-1 text-3xl font-semibold tracking-[-0.04em] text-ink">
            Stream Active
          </p>
          <p className="mt-2 max-w-xs text-xs leading-relaxed text-ink-soft">
            Continuous accelerometer & location deltas piped to live UI widgets.
          </p>
        </div>
        <div className="grid size-24 shrink-0 place-items-center rounded-3xl bg-white/85 shadow-sm">
          <Gauge className="size-11 text-sage-ink" strokeWidth={1.6} />
        </div>
      </div>
    )
  }

  return (
    <div className="bg-sage-wash px-6 pt-8 pb-6 md:px-8">
      <div className="overflow-hidden rounded-2xl border border-ink/[0.08] bg-white shadow-[0_18px_40px_-24px_rgba(20,20,20,0.3)]">
        <div className="flex items-center gap-2 border-b border-line bg-canvas px-3.5 py-2">
          <div className="flex gap-1">
            <span className="size-2 rounded-full bg-ink/15" />
            <span className="size-2 rounded-full bg-ink/15" />
            <span className="size-2 rounded-full bg-ink/15" />
          </div>
          <span className="ml-2 flex-1 truncate rounded-md bg-slate-wash px-2.5 py-0.5 font-mono text-[10px] text-muted">
            kisanmarttools.com
          </span>
        </div>
        <div className="flex items-center justify-between gap-4 p-5">
          <div>
            <p className="font-mono text-[9.5px] font-semibold tracking-[0.14em] text-sage-ink uppercase">
              Agri Machinery &amp; Equipment
            </p>
            <p className="font-tight mt-1 text-2xl font-semibold tracking-[-0.03em] text-ink">
              Kisanmart Tools
            </p>
            <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-ink-soft">
              Browse equipment by category, compare models, and connect directly with suppliers.
            </p>
          </div>
          <div className="grid size-16 shrink-0 place-items-center rounded-2xl bg-sage-wash">
            <Sun className="size-8 text-sage-ink" strokeWidth={1.6} />
          </div>
        </div>
      </div>
    </div>
  )
}
