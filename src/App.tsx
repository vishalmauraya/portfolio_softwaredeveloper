import { useEffect, useState } from 'react'
import { Analytics } from '@vercel/analytics/react'
import { MotionConfig } from 'framer-motion'
import Lenis from 'lenis'
import { Header } from './components/Header'
import { PhoneJourney } from './components/PhoneJourney'
import { WorkSection } from './components/WorkSection'
import { EarlierWorkSection } from './components/EarlierWorkSection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'
import { ResumeModal } from './components/ResumeModal'

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 1.5,
      smoothWheel: true,
    })

    let rafId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-dvh flex-col bg-canvas text-ink">
        <Header onOpenResume={() => setResumeOpen(true)} />
        <main id="top" className="flex-1">
          <PhoneJourney onOpenResume={() => setResumeOpen(true)} />
          <WorkSection />
          <EarlierWorkSection />
          <ContactSection onOpenResume={() => setResumeOpen(true)} />
        </main>
        <Footer onOpenResume={() => setResumeOpen(true)} />
        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
        <Analytics />
      </div>
    </MotionConfig>
  )
}
