import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowRight, CameraOff, QrCode, X } from 'lucide-react'
import { QR_PREFIX, copyById, scanTitles, stock, stockSchoolName } from '../lib/data.js'
import { YEARS_LEFT, safeToHandOut } from '../lib/school.js'
import { cap } from '../lib/format.js'
import { ImpactStrip, Select, Sheet, TickBadge, TopBar, useToast } from '../components/ui.jsx'

const RATINGS = ['good', 'fair', 'poor']
const stockClass = `Primary ${stock.title.split(' ').pop()}`

/** Work out which book a scanned code is for. Returns null if unknown. */
function titleFromCode(text) {
  const code = text.trim()
  if (code.startsWith(QR_PREFIX)) {
    const copy = copyById[code.slice(QR_PREFIX.length)]
    if (copy) return copy.title
  }
  return scanTitles.find((t) => t.toLowerCase() === code.toLowerCase()) ?? null
}

/** Live camera view that reports the first QR code it sees. */
function QrScanner({ onCode, onError }) {
  const handlers = useRef({ onCode, onError })
  handlers.current = { onCode, onError }

  useEffect(() => {
    let scanner = null
    let running = false
    let cancelled = false
    const stop = () => {
      if (scanner && running) {
        running = false
        scanner
          .stop()
          .then(() => scanner.clear())
          .catch(() => {})
      }
    }
    import('html5-qrcode')
      .then(({ Html5Qrcode, Html5QrcodeSupportedFormats }) => {
        if (cancelled) return undefined
        scanner = new Html5Qrcode('qr-region', {
          formatsToSupport: [Html5QrcodeSupportedFormats.QR_CODE],
          verbose: false,
        })
        // No scan box: the whole camera frame is searched, so the code can be
        // near or far. A square picture keeps the view compact on a phone.
        return scanner
          .start(
            { facingMode: 'environment' },
            { fps: 10, aspectRatio: 1 },
            (text) => handlers.current.onCode(text),
            () => {}, // no code in this frame: keep looking
          )
          .then(() => {
            running = true
            if (cancelled) stop()
          })
      })
      .catch((error) => {
        if (!cancelled) handlers.current.onError(error)
      })
    return () => {
      cancelled = true
      stop()
    }
  }, [])

  return (
    <div className="relative min-h-[200px] overflow-hidden rounded-xl bg-ink">
      <div id="qr-region" aria-label="Camera view for scanning a book's QR code" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[14%] rounded-2xl border-2 border-paper/80"
      />
    </div>
  )
}

export default function School({ go }) {
  const toast = useToast()
  const s = safeToHandOut(stock)

  const [scanning, setScanning] = useState(false)
  const [scanProblem, setScanProblem] = useState(null) // camera | unknown
  const [book, setBook] = useState(null) // { title, source }
  const [rating, setRating] = useState('good')
  const [rated, setRated] = useState([])
  const [passed, setPassed] = useState(false)
  const [confirming, setConfirming] = useState(false)
  const ratingCard = useRef(null)

  const choose = useCallback((title, source) => {
    setBook({ title, source })
    setRating('good')
    setScanning(false)
    setScanProblem(null)
  }, [])

  useEffect(() => {
    if (book) ratingCard.current?.scrollIntoView({ block: 'center', behavior: 'smooth' })
  }, [book])

  const onCode = useCallback(
    (text) => {
      const title = titleFromCode(text)
      if (title) choose(title, 'scan')
      else setScanProblem('unknown')
    },
    [choose],
  )

  function saveRating() {
    setRated((current) => [{ title: book.title, rating, id: Date.now() }, ...current])
    toast(`${book.title} saved as ${cap(rating)}`)
    setBook(null)
  }

  return (
    <>
      <TopBar label="School" onBack={() => go('home')} />
      <main className="px-4 pb-10">
        <div className="card flex items-center gap-3 px-4 py-3.5">
          <span
            aria-hidden="true"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink font-display text-[17px] text-paper"
          >
            SP
          </span>
          <div className="min-w-0">
            <p className="text-[16px] font-extrabold leading-tight">{stockSchoolName}</p>
            <p className="mt-0.5 text-[13px] leading-snug text-dim">
              Teacher view · {stockClass}
              <br />
              {stock.pupils_next_year_forecast} pupils expected next year
            </p>
          </div>
        </div>

        {/* Safe to hand out today */}
        <section className="mt-4 rounded-2xl bg-ink p-5 text-paper" aria-label="Safe to hand out today">
          <p className="eyebrow text-mute">Safe to hand out today</p>
          <p className="display mt-4 text-[152px] leading-[0.86] text-accent">{s.safe}</p>
          <p className="mt-3 text-[20px] font-extrabold leading-snug">
            more {stock.title} books are safe to hand out today
          </p>
          <p className="mt-3 border-t border-paper/20 pt-3 text-[13px] leading-snug text-mute">
            {s.usable} usable ({s.good} good + {s.fair} fair). Keep {s.keep} for next year:{' '}
            {stock.pupils_next_year_forecast} pupils plus {Math.round(stock.reserve_share * 100)}%
            spare.
          </p>
        </section>

        {/* Scan a book */}
        <section className="mt-7" aria-label="Scan a book">
          <h2 className="eyebrow px-1 text-dim">Check a book in</h2>

          {!scanning && !book && (
            <button
              type="button"
              className="btn btn-accent mt-3 w-full"
              onClick={() => {
                setScanProblem(null)
                setScanning(true)
              }}
            >
              <QrCode size={20} strokeWidth={2.5} aria-hidden="true" />
              Scan a book
            </button>
          )}

          {scanning && (
            <div className="card rise mt-3 p-4">
              <div className="flex items-center justify-between">
                <p className="text-[16px] font-extrabold">
                  {scanProblem === 'camera' ? 'Scan a book' : 'Point the camera at the QR code'}
                </p>
                <button
                  type="button"
                  aria-label="Stop scanning"
                  onClick={() => setScanning(false)}
                  className="press -mr-2 grid h-11 w-11 place-items-center rounded-full"
                >
                  <X size={20} strokeWidth={2.5} aria-hidden="true" />
                </button>
              </div>

              {scanProblem === 'camera' ? (
                <div role="alert" className="mt-2 flex gap-3 rounded-xl border-[1.5px] border-ink p-4">
                  <CameraOff size={20} strokeWidth={2.25} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-[15px] font-extrabold leading-snug">Camera not available</p>
                    <p className="mt-1 text-[14px] leading-snug text-dim">
                      Allow camera access in your browser settings, or pick the book below.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="mt-2">
                  <QrScanner onCode={onCode} onError={() => setScanProblem('camera')} />
                  {scanProblem === 'unknown' && (
                    <p role="alert" className="mt-3 text-[14px] font-semibold leading-snug">
                      That code isn&rsquo;t a BookBridge book. Try again or pick the book below.
                    </p>
                  )}
                </div>
              )}

              <div className="mt-4">
                <Select
                  id="pick-title"
                  label="No QR code? Pick the book"
                  value=""
                  onChange={(e) => e.target.value && choose(e.target.value, 'picked')}
                >
                  <option value="">Choose a title</option>
                  {scanTitles.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </Select>
              </div>
              <p className="mt-3 text-[13px] leading-snug text-dim">
                Trying the demo?{' '}
                <a
                  href="/demo-qr-mathematics-5.svg"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center font-extrabold text-ink underline underline-offset-2"
                >
                  Open a sample QR code
                </a>
              </p>
            </div>
          )}

          {book && (
            <div ref={ratingCard} className="card rise mt-3 p-4">
              <div className="flex items-start gap-3">
                <TickBadge size={24} />
                <div className="min-w-0 flex-1">
                  <p className="eyebrow text-dim">{book.source === 'scan' ? 'Scanned' : 'Picked'}</p>
                  <p className="mt-1 text-[19px] font-extrabold leading-tight">{book.title}</p>
                </div>
                <button
                  type="button"
                  aria-label="Cancel this book"
                  onClick={() => setBook(null)}
                  className="press -mr-2 -mt-2 grid h-11 w-11 place-items-center rounded-full"
                >
                  <X size={20} strokeWidth={2.5} aria-hidden="true" />
                </button>
              </div>

              <p id="rating-label" className="mt-4 text-[13px] font-semibold text-dim">
                Teacher&rsquo;s rating
              </p>
              <div
                role="radiogroup"
                aria-labelledby="rating-label"
                className="mt-1.5 grid grid-cols-3 gap-2"
              >
                {RATINGS.map((r) => (
                  <button
                    key={r}
                    type="button"
                    role="radio"
                    aria-checked={rating === r}
                    onClick={() => setRating(r)}
                    className={`press min-h-[48px] rounded-xl border-[1.5px] border-ink text-[15px] font-extrabold ${
                      rating === r ? 'bg-ink text-paper' : 'bg-transparent text-ink'
                    }`}
                  >
                    {cap(r)}
                  </button>
                ))}
              </div>
              <p className="mt-3 text-[14px] leading-snug" aria-live="polite">
                {rating === 'poor' ? (
                  <>
                    <strong className="font-extrabold">About 1 year of use left.</strong> Set aside
                    for repair, not handed out.
                  </>
                ) : (
                  <strong className="font-extrabold">
                    About {YEARS_LEFT[rating]} years of use left.
                  </strong>
                )}
              </p>
              <button type="button" className="btn btn-ink mt-4 w-full" onClick={saveRating}>
                Save rating
              </button>
            </div>
          )}

          {rated.length > 0 && (
            <ul className="card mt-3 divide-y divide-line" aria-label="Books checked in today">
              {rated.map((r) => (
                <li key={r.id} className="rise flex items-center gap-3 px-4 py-3">
                  <TickBadge size={20} />
                  <span className="min-w-0 flex-1 text-[15px] font-semibold">{r.title}</span>
                  <span className="chip">{cap(r.rating)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Stock */}
        <section className="mt-7" aria-label={`${stock.title} copies`}>
          <h2 className="eyebrow px-1 text-dim">{stock.title} copies</h2>
          <dl className="mt-3 grid grid-cols-3 gap-2">
            {RATINGS.map((r) => (
              <div key={r} className="card px-3 py-3">
                <dt className="text-[13px] font-semibold text-dim">{cap(r)}</dt>
                <dd className="mt-1 font-display text-[32px] leading-none">{stock.copies[r]}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* End of year */}
        <section className="mt-7" aria-label="End of year">
          <h2 className="eyebrow px-1 text-dim">End of year</h2>
          {passed ? (
            <div className="rise mt-3 flex items-start gap-3 rounded-2xl border-[1.5px] border-ink p-4">
              <TickBadge size={24} />
              <div>
                <p className="text-[16px] font-extrabold leading-snug">
                  {s.usable} {stock.title} books passed on
                </p>
                <p className="mt-1 text-[14px] leading-snug text-dim">
                  They are marked for next year&rsquo;s {stockClass} class. {s.poor} poor copies
                  are set aside.
                </p>
              </div>
            </div>
          ) : (
            <button type="button" className="btn btn-line mt-3 w-full" onClick={() => setConfirming(true)}>
              Pass books to the next class
              <ArrowRight size={20} strokeWidth={2.5} aria-hidden="true" />
            </button>
          )}
        </section>

        <div className="mt-7">
          <ImpactStrip />
        </div>
      </main>

      {confirming && (
        <Sheet label="Pass books to the next class" onClose={() => setConfirming(false)}>
          <p className="eyebrow text-dim">End of year</p>
          <h2 className="display mt-2 text-[44px]">
            Pass {s.usable} books
            <br />
            to the next class?
          </h2>
          <p className="mt-4 text-[15px] leading-snug text-dim">
            All good and fair {stock.title} copies are marked as passed on to next year&rsquo;s{' '}
            {stockClass} class. The {s.poor} poor copies are set aside.
          </p>
          <div className="mt-6 space-y-3">
            <button
              type="button"
              className="btn btn-ink w-full"
              onClick={() => {
                setPassed(true)
                setConfirming(false)
                toast(`${s.usable} books passed to the next class`)
              }}
            >
              Yes, pass them on
            </button>
            <button type="button" className="btn btn-line w-full" onClick={() => setConfirming(false)}>
              Not yet
            </button>
          </div>
        </Sheet>
      )}
    </>
  )
}
