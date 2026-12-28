import { useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { ArrowUp, MapPin, Phone, X } from 'lucide-react'
import { EASE_OUT_EXPO, VIEWPORT_ONCE } from '../lib/motion'
import {
  CHAT_SUGGESTIONS,
  getAssistantReply,
  PROFILE,
} from '../data/portfolio'

const HEADLINE_LINES = [
  ['Have', 'a', 'system', 'in', 'mind?'],
  ['Let’s', 'talk.'],
]

function RevealWord({
  word,
  progress,
  index,
  total,
}: {
  word: string
  progress: MotionValue<number>
  index: number
  total: number
}) {
  const opacity = useTransform(progress, [index / total, (index + 1) / total], [0.14, 1])
  return (
    <>
      <motion.span style={{ opacity }}>{word}</motion.span>{' '}
    </>
  )
}

function TalkHeadline({ id }: { id: string }) {
  const ref = useRef<HTMLHeadingElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'end 0.45'],
  })

  const total = HEADLINE_LINES.flat().length
  let counter = 0

  return (
    <h2
      ref={ref}
      id={id}
      aria-label="Have a system in mind? Let’s talk."
      className="font-tight text-[clamp(3rem,9vw,8rem)] leading-[0.95] font-semibold tracking-[-0.055em] text-ink"
    >
      {HEADLINE_LINES.map((line, lineIdx) => (
        <span aria-hidden="true" key={lineIdx} className="block text-balance">
          {line.map((word) => (
            <RevealWord
              key={word}
              word={word}
              progress={scrollYProgress}
              index={counter++}
              total={total}
            />
          ))}
        </span>
      ))}
    </h2>
  )
}

function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="group font-tight relative inline-flex cursor-pointer flex-wrap items-center gap-3 text-left text-[clamp(1.25rem,2.8vw,2rem)] font-semibold tracking-[-0.03em] break-all text-ink"
    >
      <span className="underline decoration-ink/15 decoration-2 underline-offset-[7px] transition-colors group-hover:decoration-ink">
        {email}
      </span>
      <span className="relative h-5 w-16 shrink-0 overflow-hidden text-sm font-normal tracking-normal text-muted">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={copied ? 'copied' : 'copy'}
            className="absolute inset-0"
            initial={{ y: '100%' }}
            animate={{ y: '0%' }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
          >
            {copied ? 'Copied' : 'Copy'}
          </motion.span>
        </AnimatePresence>
      </span>
      <span role="status" className="sr-only">
        {copied ? 'Email copied to clipboard' : ''}
      </span>
    </button>
  )
}

interface ChatMessage {
  id: number
  from: 'assistant' | 'user'
  text: string
}

function AskVishalCard() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      from: 'assistant',
      text: "Hey, I'm Vishal's assistant. Ask me about his experience, real-time projects, or engineering stack.",
    },
  ])
  const [input, setInput] = useState('')
  const [aboutOpen, setAboutOpen] = useState(false)
  const listRef = useRef<HTMLDivElement>(null)

  const sendMessage = (text: string) => {
    const trimmed = text.trim()
    if (!trimmed) return
    const nextUser: ChatMessage = {
      id: Date.now(),
      from: 'user',
      text: trimmed,
    }
    const nextReply: ChatMessage = {
      id: Date.now() + 1,
      from: 'assistant',
      text: getAssistantReply(trimmed),
    }
    setMessages((prev) => [...prev, nextUser, nextReply])
    setInput('')
    requestAnimationFrame(() => {
      listRef.current?.scrollTo({
        top: listRef.current.scrollHeight,
        behavior: 'smooth',
      })
    })
  }

  return (
    <>
      <div className="mx-auto w-full max-w-md overflow-hidden rounded-[2rem] border border-ink/[0.07] bg-surface shadow-[0_50px_100px_-50px_rgba(17,17,17,0.35)]">
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-line px-5 py-4">
          <button
            type="button"
            onClick={() => setAboutOpen(true)}
            aria-label="About Vishal"
            className="font-tight relative grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-ink text-sm font-semibold text-canvas ring-2 ring-canvas transition-transform hover:scale-105"
          >
            VK
            <span
              aria-hidden="true"
              className="absolute right-0 bottom-0 size-2.5 rounded-full bg-emerald-500 ring-2 ring-white"
            />
          </button>
          <div className="min-w-0 flex-1">
            <p className="font-tight text-[0.95rem] font-semibold tracking-tight text-ink">
              {PROFILE.name}
            </p>
            <p className="truncate text-xs text-muted">
              Software Engineer · Ask anything
            </p>
          </div>
          <button
            type="button"
            onClick={() => setAboutOpen(true)}
            className="cursor-pointer rounded-full border border-line px-2.5 py-1 text-[11px] font-medium text-ink-soft transition-colors hover:bg-slate-wash"
          >
            Bio
          </button>
        </div>

        {/* Messages */}
        <div
          ref={listRef}
          data-lenis-prevent
          className="flex h-64 flex-col gap-2.5 overflow-y-auto overscroll-contain px-5 py-4"
        >
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
              className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-[13.5px] leading-relaxed ${
                msg.from === 'user'
                  ? 'self-end rounded-br-sm bg-ink text-canvas'
                  : 'self-start rounded-bl-sm bg-slate-wash text-ink-soft'
              }`}
            >
              {msg.text}
            </motion.div>
          ))}
        </div>

        {/* Quick suggestions */}
        <div className="flex flex-wrap gap-1.5 border-t border-line/70 px-5 pt-3">
          {CHAT_SUGGESTIONS.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => sendMessage(chip)}
              className="cursor-pointer rounded-full border border-ink/[0.08] bg-canvas px-2.5 py-1 text-[11px] font-medium text-ink-soft transition-colors hover:border-accent/40 hover:text-accent"
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Composer */}
        <form
          onSubmit={(e) => {
            e.preventDefault()
            sendMessage(input)
          }}
          className="flex items-center gap-2 p-4 pt-3"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about projects or stack…"
            aria-label="Ask Vishal's assistant a question"
            className="h-10 flex-1 rounded-full border border-line bg-canvas px-4 text-sm text-ink placeholder:text-muted focus:border-ink/30 focus:outline-none"
          />
          <button
            type="submit"
            disabled={!input.trim()}
            aria-label="Send message"
            className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full bg-accent text-white transition-transform hover:scale-105 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowUp className="size-4" strokeWidth={2.4} />
          </button>
        </form>
      </div>

      {/* Quick Bio Modal */}
      <AnimatePresence>
        {aboutOpen ? (
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setAboutOpen(false)}
              className="fixed inset-0 bg-night/50 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
              className="relative z-10 w-full max-w-md rounded-3xl bg-canvas p-6 shadow-2xl md:p-7"
            >
              <button
                type="button"
                onClick={() => setAboutOpen(false)}
                aria-label="Close bio"
                className="absolute top-4 right-4 grid size-8 cursor-pointer place-items-center rounded-full border border-line bg-surface text-ink hover:bg-slate-wash"
              >
                <X className="size-4" />
              </button>
              <p className="font-mono text-[11px] tracking-[0.16em] text-accent uppercase">
                About
              </p>
              <h3 className="font-tight mt-1 text-2xl font-semibold tracking-tight text-ink">
                {PROFILE.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                {PROFILE.summary}
              </p>
              <div className="mt-5 flex flex-col gap-1.5 border-t border-line pt-4 text-xs text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-3.5 text-accent" /> {PROFILE.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="size-3.5 text-accent" /> {PROFILE.phone}
                </span>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </>
  )
}

interface ContactSectionProps {
  onOpenResume: () => void
}

export function ContactSection({ onOpenResume }: ContactSectionProps) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-x-clip border-t border-ink/[0.07] py-24 md:py-36"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 md:px-10">
        <TalkHeadline id="contact-title" />

        <div className="mt-16 grid items-center gap-14 md:mt-24 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-6">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
              className="max-w-md text-lg leading-relaxed text-ink-soft md:text-xl"
            >
              Building real-time systems, mobile apps, or full-stack products? Always up for talking C++, Flutter, networking, and clean architecture.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="mt-9"
            >
              <CopyEmail email={PROFILE.email} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.65, delay: 0.14, ease: EASE_OUT_EXPO }}
              className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted"
            >
              <a
                href={PROFILE.phoneHref}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
              >
                <Phone className="size-3.5" /> {PROFILE.phone}
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-3.5" /> {PROFILE.location}
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.65, delay: 0.2, ease: EASE_OUT_EXPO }}
              className="mt-9 flex flex-wrap gap-x-7 gap-y-3"
            >
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="font-tight group inline-flex items-center gap-1 text-[1.05rem] font-medium text-accent"
              >
                LinkedIn
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                >
                  ›
                </span>
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="font-tight group inline-flex items-center gap-1 text-[1.05rem] font-medium text-accent"
              >
                GitHub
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
                className="font-tight group inline-flex cursor-pointer items-center gap-1 text-[1.05rem] font-medium text-accent"
              >
                Résumé
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                >
                  ›
                </span>
              </button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="md:col-span-6"
          >
            <AskVishalCard />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
