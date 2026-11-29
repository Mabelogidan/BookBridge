import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { ArrowLeft, Check, ChevronDown, Leaf } from 'lucide-react'
import { CO2_KG_PER_BOOK, NAIRA_PER_BOOK, naira } from '../lib/format.js'

/* ---------- Top bar ---------- */

export function TopBar({ label, onBack }) {
  return (
    <header className="flex h-14 items-center gap-1 px-2">
      <button
        type="button"
        onClick={onBack}
        aria-label="Back"
        className="press grid h-11 w-11 place-items-center rounded-full"
      >
        <ArrowLeft size={22} strokeWidth={2.5} aria-hidden="true" />
      </button>
      <span className="font-display text-[19px] uppercase tracking-wide">BookBridge</span>
      <span className="eyebrow ml-auto pr-3 text-dim">{label}</span>
    </header>
  )
}

/* ---------- Toast ---------- */

const ToastContext = createContext(() => {})
export const useToast = () => useContext(ToastContext)

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null)
  const timer = useRef(null)
  const show = useCallback((message) => {
    clearTimeout(timer.current)
    setToast({ message, key: Date.now() })
    timer.current = setTimeout(() => setToast(null), 2800)
  }, [])
  useEffect(() => () => clearTimeout(timer.current), [])

  return (
    <ToastContext.Provider value={show}>
      {children}
      <div
        aria-live="polite"
        role="status"
        className="pointer-events-none fixed inset-x-0 top-3 z-50 mx-auto w-full max-w-[420px] px-4"
      >
        {toast && (
          <div
            key={toast.key}
            className="rise flex items-center gap-3 rounded-2xl bg-ink px-4 py-3 text-[15px] font-semibold text-paper"
          >
            <TickBadge />
            <span>{toast.message}</span>
          </div>
        )}
      </div>
    </ToastContext.Provider>
  )
}

/* ---------- Small pieces ---------- */

export function TickBadge({ size = 22 }) {
  return (
    <span
      aria-hidden="true"
      className="grid shrink-0 place-items-center rounded-full bg-accent text-ink"
      style={{ width: size, height: size }}
    >
      <Check size={Math.round(size * 0.62)} strokeWidth={3.5} />
    </span>
  )
}

export function ImpactStrip() {
  return (
    <aside className="flex items-start gap-3 rounded-2xl border border-ink px-4 py-3.5">
      <Leaf size={20} strokeWidth={2.25} className="mt-0.5 shrink-0" aria-hidden="true" />
      <p className="text-[14px] leading-snug">
        Every book passed on saves a family about{' '}
        <strong className="font-extrabold">{naira(NAIRA_PER_BOOK)}</strong> and avoids about{' '}
        <strong className="font-extrabold">
          {CO2_KG_PER_BOOK} kg of CO<sub>2</sub>
        </strong>
        .
      </p>
    </aside>
  )
}

export function Select({ label, hideLabel = false, value, onChange, children, id }) {
  return (
    <label className="block" htmlFor={id}>
      <span className={hideLabel ? 'sr-only' : 'mb-1.5 block text-[13px] font-semibold text-dim'}>
        {label}
      </span>
      <span className="relative block">
        <select id={id} className="field" value={value} onChange={onChange}>
          {children}
        </select>
        <ChevronDown
          size={18}
          strokeWidth={2.5}
          aria-hidden="true"
          className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
        />
      </span>
    </label>
  )
}

/* ---------- Bottom sheet (confirmation card) ---------- */

export function Sheet({ label, onClose, children }) {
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
      className="fade fixed inset-0 z-40 flex items-end justify-center bg-ink/70"
      onClick={onClose}
    >
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="sheet-up w-full max-w-[420px] rounded-t-[24px] bg-paper px-6 pb-[max(24px,env(safe-area-inset-bottom))] pt-3 outline-none"
      >
        <div aria-hidden="true" className="mx-auto mb-5 h-1 w-10 rounded-full bg-line" />
        {children}
      </div>
    </div>
  )
}

/* ---------- Count-up number ---------- */

export function useCountUp(target, run = true, duration = 900) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!run) return undefined
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduce || target === 0) {
      setValue(target)
      return undefined
    }
    let frame
    const start = performance.now()
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - (1 - t) ** 3
      setValue(Math.round(target * eased))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target, run, duration])
  return value
}
