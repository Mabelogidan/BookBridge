import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, ChevronRight, Forward, Hash, MessageCircle, SendHorizontal } from 'lucide-react'
import data, { bookTitles, parent, parentSchoolName } from '../lib/data.js'
import { findBooks } from '../lib/bookfinder.js'

// Two previews of what comes after the web app: WhatsApp and USSD.
// They are pictures of the plan. Nothing here sends or receives anything.

const shortSchool = parentSchoolName.replace(/\s+School$/i, '')

/** Full-screen preview with a clear "coming next" label. */
function PreviewScreen({ title, onClose, children }) {
  const panel = useRef(null)
  useEffect(() => {
    const previous = document.activeElement
    panel.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
      previous?.focus?.()
    }
  }, [onClose])

  return (
    <div
      ref={panel}
      role="dialog"
      aria-modal="true"
      aria-label={`${title}. Preview: coming next`}
      tabIndex={-1}
      className="fade fixed inset-y-0 left-1/2 z-40 w-full max-w-[420px] -translate-x-1/2 overflow-y-auto bg-paper outline-none"
    >
      <header className="flex h-14 items-center gap-1 px-2">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close preview"
          className="press grid h-11 w-11 place-items-center rounded-full"
        >
          <ArrowLeft size={22} strokeWidth={2.5} aria-hidden="true" />
        </button>
        <span className="font-display text-[19px] uppercase tracking-wide">BookBridge</span>
        <span className="eyebrow ml-auto pr-3 text-dim">{title}</span>
      </header>

      <div className="px-4 pb-6">
        <div className="rounded-2xl bg-ink px-4 py-3 text-paper">
          <p className="eyebrow">Preview: coming next</p>
          <p className="mt-1 text-[13px] leading-snug text-mute">
            This shows what is planned. It is not live and sends nothing.
          </p>
        </div>
        {children}
      </div>
    </div>
  )
}

function WhatsAppPreview({ result, onClose }) {
  return (
    <PreviewScreen title="WhatsApp" onClose={onClose}>
      <h1 className="display mt-5 text-[40px]">
        Forward the list.
        <br />
        Get the answer.
      </h1>
      <p className="mt-3 text-[15px] leading-snug text-dim">
        Schools already send book lists on WhatsApp. A parent forwards the list to BookBridge and
        the matches come back in the chat.
      </p>

      <div className="card mt-5 overflow-hidden" aria-label="Example WhatsApp chat">
        <div className="flex items-center gap-3 border-b border-line px-4 py-3">
          <span
            aria-hidden="true"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink font-display text-[15px] text-paper"
          >
            BB
          </span>
          <div>
            <p className="text-[15px] font-extrabold leading-tight">BookBridge</p>
            <p className="text-[12px] text-dim">WhatsApp chat</p>
          </div>
        </div>

        <div className="space-y-3 bg-paper px-3 py-4">
          <div className="rise ml-auto w-fit max-w-[78%] rounded-2xl rounded-br-md bg-ink p-2 text-paper">
            <p className="flex items-center gap-1 px-1.5 pb-1.5 text-[11px] italic text-mute">
              <Forward size={12} strokeWidth={2.25} aria-hidden="true" />
              Forwarded
            </p>
            <img
              src="/demo_book_list.png"
              alt="Photo of the school's book list"
              className="h-24 w-44 rounded-xl object-cover object-top"
            />
            <p className="px-1.5 pt-2 text-[14px] leading-snug">
              {parent.child.split(' ')[0]}&rsquo;s book list
            </p>
          </div>

          <div
            className="rise mr-auto max-w-[84%] rounded-2xl rounded-bl-md border border-line bg-card px-3.5 py-3"
            style={{ animationDelay: '250ms' }}
          >
            <p className="eyebrow text-dim">BookBridge</p>
            <p className="mt-1.5 text-[15px] leading-snug">
              <strong className="font-extrabold">
                {result.found} of your {result.total} books are available nearby.
              </strong>{' '}
              Reply <strong className="font-extrabold">1</strong> to reserve them for pickup at{' '}
              {parentSchoolName} office.
            </p>
          </div>
        </div>

        <div aria-hidden="true" className="flex items-center gap-2 border-t border-line px-3 py-2.5">
          <span className="flex h-10 flex-1 items-center rounded-full border border-line px-4 text-[14px] text-dim">
            Reply 1 to reserve
          </span>
          <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-paper">
            <SendHorizontal size={18} strokeWidth={2.25} />
          </span>
        </div>
      </div>
    </PreviewScreen>
  )
}

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#']

function UssdPreview({ result, onClose }) {
  const [step, setStep] = useState(1)
  return (
    <PreviewScreen title="Basic phone" onClose={onClose}>
      <h1 className="display mt-5 text-[40px]">
        No data.
        <br />
        No smartphone.
      </h1>
      <p className="mt-3 text-[15px] leading-snug text-dim">
        On a basic phone, a parent dials a short code such as *xyz# and follows the menu, the same
        way people check airtime. This is USSD.
      </p>

      {/* A simple feature phone */}
      <div className="mx-auto mt-4 w-[272px] rounded-[32px] bg-ink p-4 pb-5">
        <div aria-hidden="true" className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-mute/50" />
        <div
          aria-live="polite"
          className="min-h-[164px] rounded-xl bg-paper p-4 font-mono text-[14px] leading-relaxed text-ink"
        >
          <p className="text-[11px] uppercase tracking-widest text-dim">BookBridge *xyz#</p>
          {step === 1 ? (
            <div key="menu" className="fade mt-2">
              <p>1. Find books for my child</p>
              <p>2. Give books to my child&rsquo;s school</p>
            </div>
          ) : (
            <div key="result" className="fade mt-2">
              <p>
                {parent.class} at {shortSchool}:
              </p>
              <p className="font-bold">
                {result.found} of {result.total} books available.
              </p>
              <p className="mt-2">1. Reserve them</p>
            </div>
          )}
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {KEYS.map((k) =>
            k === '1' ? (
              <button
                key={k}
                type="button"
                onClick={() => setStep(2)}
                aria-label="Press 1 on the keypad"
                className="press grid h-9 place-items-center rounded-lg bg-paper font-mono text-[15px] text-ink"
              >
                {k}
              </button>
            ) : (
              <span
                key={k}
                aria-hidden="true"
                className="grid h-9 place-items-center rounded-lg bg-paper/10 font-mono text-[15px] text-paper"
              >
                {k}
              </span>
            ),
          )}
        </div>
      </div>

      <div className="mt-4">
        {step === 1 ? (
          <button type="button" className="btn btn-ink w-full" onClick={() => setStep(2)}>
            Press 1: find books for my child
          </button>
        ) : (
          <button type="button" className="btn btn-line w-full" onClick={() => setStep(1)}>
            Back to the menu
          </button>
        )}
      </div>
    </PreviewScreen>
  )
}

function PreviewRow({ icon: Icon, title, text, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`${title}. ${text}. Open preview`}
      className="press flex w-full items-center gap-3 px-4 py-3.5 text-left"
    >
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ink text-paper">
        <Icon size={20} strokeWidth={2.25} aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[16px] font-extrabold leading-tight">{title}</span>
        <span className="mt-0.5 block text-[13px] leading-snug text-dim">{text}</span>
      </span>
      <ChevronRight size={20} strokeWidth={2.5} className="shrink-0" aria-hidden="true" />
    </button>
  )
}

/** "Coming next" card for the bottom of the BookFinder results screen. */
export default function ComingNext() {
  const [open, setOpen] = useState(null) // whatsapp | ussd
  const result = useMemo(() => findBooks(bookTitles, data), [])
  const close = useCallback(() => setOpen(null), [])

  return (
    <section aria-label="Coming next">
      <h2 className="eyebrow px-1 text-dim">Coming next</h2>
      <div className="card mt-3 divide-y divide-line">
        <PreviewRow
          icon={MessageCircle}
          title="WhatsApp"
          text="Forward the list, get matches in the chat"
          onClick={() => setOpen('whatsapp')}
        />
        <PreviewRow
          icon={Hash}
          title="Basic phone (USSD)"
          text="No data or smartphone needed"
          onClick={() => setOpen('ussd')}
        />
      </div>
      {open === 'whatsapp' && <WhatsAppPreview result={result} onClose={close} />}
      {open === 'ussd' && <UssdPreview result={result} onClose={close} />}
    </section>
  )
}
