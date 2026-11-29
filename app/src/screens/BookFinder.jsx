import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowRight,
  Camera,
  CircleAlert,
  ImageUp,
  ListChecks,
  MapPin,
  RotateCcw,
  ShieldCheck,
  X,
} from 'lucide-react'
import data, { bookTitles, parent, parentSchoolName } from '../lib/data.js'
import { findBooks, matchesExpected } from '../lib/bookfinder.js'
import { matchTitles } from '../lib/titles.js'
import { prepareImage, readText, warmUpOcr } from '../lib/ocr.js'
import { cap, naira } from '../lib/format.js'
import ComingNext from './ComingNext.jsx'
import {
  ImpactStrip,
  Select,
  Sheet,
  TickBadge,
  TopBar,
  useCountUp,
} from '../components/ui.jsx'

let nextRowId = 1
const toRows = (titles) => titles.map((title) => ({ id: nextRowId++, title }))
const childFirstName = parent.child.split(' ')[0]

const PROBLEMS = {
  nothing: {
    title: "We couldn't read any book titles",
    text: 'Try a closer, sharper photo in good light. Or use the sample list.',
  },
  failed: {
    title: "We couldn't read that photo",
    text: 'The reader took too long or did not load. Check your connection and try again, or use the sample list.',
  },
}

export default function BookFinder({ go }) {
  const [stage, setStage] = useState('start') // start | reading | review | results
  const [photo, setPhoto] = useState(null)
  const [progress, setProgress] = useState(0)
  const [rows, setRows] = useState([])
  const [source, setSource] = useState('sample')
  const [problem, setProblem] = useState(null)
  const [editing, setEditing] = useState(null)
  const [sheet, setSheet] = useState(null)
  const [reserved, setReserved] = useState(false)
  const run = useRef(0)
  const cameraInput = useRef(null)
  const uploadInput = useRef(null)

  // Load the photo reader in the background so the first photo reads faster.
  useEffect(() => {
    warmUpOcr().catch(() => {})
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [stage])

  const result = useMemo(
    () =>
      findBooks(
        rows.map((r) => r.title),
        data,
      ),
    [rows],
  )

  // With the full list, the result must match the answer stored in the data.
  useEffect(() => {
    const fullList = rows.map((r) => r.title).join('|') === bookTitles.join('|')
    if (stage === 'results' && fullList) {
      console.assert(
        matchesExpected(result, data.expected_bookfinder_result),
        'BookFinder result does not match expected_bookfinder_result',
      )
    }
  }, [stage, rows, result])

  const keep = useCountUp(result.saved, stage === 'results')

  async function handlePhoto(event) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    const id = ++run.current
    setProblem(null)
    setProgress(0)
    setPhoto(null)
    setStage('reading')
    try {
      const canvas = await prepareImage(file)
      if (run.current !== id) return
      setPhoto(canvas.toDataURL('image/jpeg', 0.8))
      const started = Date.now()
      const text = await readText(canvas, (p) => run.current === id && setProgress(p))
      const titles = matchTitles(text, bookTitles)
      // Keep the scan on screen long enough to see what is happening.
      const wait = 1200 - (Date.now() - started)
      if (wait > 0) await new Promise((resolve) => setTimeout(resolve, wait))
      if (run.current !== id) return
      if (titles.length === 0) {
        setProblem('nothing')
        setStage('start')
        return
      }
      setRows(toRows(titles))
      setSource('photo')
      setReserved(false)
      setStage('review')
    } catch (error) {
      if (run.current !== id) return
      console.error(error)
      setProblem('failed')
      setStage('start')
    }
  }

  function loadSampleList() {
    run.current += 1
    setProblem(null)
    setRows(toRows(bookTitles))
    setSource('sample')
    setReserved(false)
    setStage('review')
  }

  function startAgain() {
    run.current += 1
    setRows([])
    setEditing(null)
    setProblem(null)
    setReserved(false)
    setStage('start')
  }

  function changeTitle(id, title) {
    setRows((current) =>
      current.filter((r) => r.id === id || r.title !== title).map((r) => (r.id === id ? { ...r, title } : r)),
    )
    setEditing(null)
    setReserved(false)
  }

  function back() {
    if (stage === 'results') setStage('review')
    else if (stage === 'review' || stage === 'reading') startAgain()
    else go('home')
  }

  const missing = bookTitles.filter((t) => !rows.some((r) => r.title === t))
  const foundItems = result.items.filter((i) => i.found)
  const buyItems = result.items.filter((i) => !i.found)

  return (
    <>
      <TopBar label="BookFinder" onBack={back} />

      {/* ---------- 1. Start ---------- */}
      {stage === 'start' && (
        <main className="px-4 pb-8">
          <div className="card flex items-center gap-3 px-4 py-3.5">
            <span
              aria-hidden="true"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink font-display text-[17px] text-paper"
            >
              AS
            </span>
            <div className="min-w-0">
              <p className="text-[16px] font-extrabold leading-tight">{parent.display_name}</p>
              <p className="mt-0.5 text-[13px] leading-snug text-dim">
                Parent of {childFirstName}, {parent.class}
                <br />
                {parentSchoolName}
              </p>
            </div>
          </div>

          <h1 className="display mt-8 text-[64px]">
            Snap the
            <br />
            book list.
          </h1>
          <p className="mt-4 text-[16px] leading-snug text-dim">
            Take a photo of the school&rsquo;s book list. BookBridge reads every title and looks
            for copies nearby before you buy.
          </p>

          {problem && (
            <div role="alert" className="rise mt-5 flex gap-3 rounded-2xl border-[1.5px] border-ink p-4">
              <CircleAlert size={20} strokeWidth={2.25} className="mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-[15px] font-extrabold leading-snug">{PROBLEMS[problem].title}</p>
                <p className="mt-1 text-[14px] leading-snug text-dim">{PROBLEMS[problem].text}</p>
              </div>
            </div>
          )}

          <div className="mt-6 space-y-3">
            <button type="button" className="btn btn-accent w-full" onClick={() => cameraInput.current.click()}>
              <Camera size={20} strokeWidth={2.5} aria-hidden="true" />
              Snap the book list
            </button>
            <button type="button" className="btn btn-line w-full" onClick={() => uploadInput.current.click()}>
              <ImageUp size={20} strokeWidth={2.5} aria-hidden="true" />
              Upload a photo
            </button>
            <button type="button" className="btn btn-line w-full" onClick={loadSampleList}>
              <ListChecks size={20} strokeWidth={2.5} aria-hidden="true" />
              Use sample list
            </button>
          </div>
          <input
            ref={cameraInput}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            tabIndex={-1}
            aria-hidden="true"
            onChange={handlePhoto}
          />
          <input
            ref={uploadInput}
            type="file"
            accept="image/*"
            className="hidden"
            tabIndex={-1}
            aria-hidden="true"
            onChange={handlePhoto}
          />

          <p className="mt-5 text-[13px] leading-snug text-dim">
            Need a list to photograph?{' '}
            <a
              href="/demo_book_list.png"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center font-extrabold text-ink underline underline-offset-2"
            >
              Open the sample book list
            </a>
          </p>
        </main>
      )}

      {/* ---------- 2. Reading the photo ---------- */}
      {stage === 'reading' && (
        <main className="px-4 pb-8">
          <h1 className="display mt-2 text-[48px]">
            Reading
            <br />
            the list
          </h1>
          <div className="relative mt-5 aspect-[4/5] overflow-hidden rounded-2xl border-[1.5px] border-ink bg-card">
            {photo && (
              <img
                src={photo}
                alt="Your photo of the book list"
                className="fade h-full w-full object-contain object-top p-3"
              />
            )}
            <div className="scan-line" aria-hidden="true" />
          </div>
          <div
            role="status"
            aria-live="polite"
            className="mt-4 flex items-center justify-between gap-3 text-[14px] font-semibold"
          >
            <span>Reading every title, so you don&rsquo;t type anything</span>
            <span className="tabular-nums">{progress > 0 ? `${Math.round(progress * 100)}%` : ''}</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line" aria-hidden="true">
            <div
              className="h-full bg-ink transition-[width] duration-200"
              style={{ width: `${Math.round(progress * 100)}%` }}
            />
          </div>
          <button type="button" className="btn btn-line mt-6 w-full" onClick={startAgain}>
            Cancel
          </button>
        </main>
      )}

      {/* ---------- 3. Check the titles ---------- */}
      {stage === 'review' && (
        <main className="px-4 pb-8">
          <p className="eyebrow mt-2 text-dim">
            {source === 'photo' ? 'Read from your photo' : 'Sample list'}
          </p>
          <h1 className="display mt-2 text-[56px]">
            {rows.length} {rows.length === 1 ? 'title' : 'titles'}
            <br />
            on the list.
          </h1>
          <p className="mt-3 text-[15px] leading-snug text-dim">
            Tap a title to fix it, or remove one you don&rsquo;t need.
          </p>

          {rows.length > 0 ? (
            <ol className="card mt-5 divide-y divide-line overflow-hidden">
              {rows.map((row, i) => (
                <li
                  key={row.id}
                  className="rise flex min-h-[56px] items-center gap-2 pl-4 pr-1"
                  style={{ animationDelay: `${i * 90}ms` }}
                >
                  <span aria-hidden="true" className="w-6 shrink-0 font-display text-[18px] text-dim">
                    {i + 1}
                  </span>
                  {editing === row.id ? (
                    <div className="flex-1 py-1.5">
                      <Select
                        id={`title-${row.id}`}
                        label={`Correct title for line ${i + 1}`}
                        hideLabel
                        value={row.title}
                        onChange={(e) => changeTitle(row.id, e.target.value)}
                      >
                        {bookTitles.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </Select>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setEditing(row.id)}
                      aria-label={`Fix title: ${row.title}`}
                      className="flex min-h-[44px] flex-1 items-center text-left text-[16px] font-semibold"
                    >
                      {row.title}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setRows((current) => current.filter((r) => r.id !== row.id))
                      setReserved(false)
                    }}
                    aria-label={`Remove ${row.title}`}
                    className="press grid h-11 w-11 shrink-0 place-items-center rounded-full"
                  >
                    <X size={18} strokeWidth={2.25} className="text-dim" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ol>
          ) : (
            <div className="card mt-5 p-5">
              <p className="text-[16px] font-extrabold">No titles on the list</p>
              <p className="mt-1 text-[14px] leading-snug text-dim">
                Add a title below, or start again with a new photo.
              </p>
            </div>
          )}

          {missing.length > 0 && (
            <div className="mt-3">
              <Select
                id="add-title"
                label="Add a title"
                hideLabel
                value=""
                onChange={(e) => {
                  if (!e.target.value) return
                  setRows((current) => [...current, ...toRows([e.target.value])])
                  setReserved(false)
                }}
              >
                <option value="">Add a missing title</option>
                {missing.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </Select>
            </div>
          )}

          <div className="mt-6 space-y-3">
            <button
              type="button"
              className="btn btn-accent w-full"
              disabled={rows.length === 0}
              onClick={() => {
                setEditing(null)
                setStage('results')
              }}
            >
              Find these books
              <ArrowRight size={20} strokeWidth={2.5} aria-hidden="true" />
            </button>
            <button type="button" className="btn btn-line w-full" onClick={startAgain}>
              <RotateCcw size={18} strokeWidth={2.5} aria-hidden="true" />
              Start again
            </button>
          </div>
        </main>
      )}

      {/* ---------- 4. Results ---------- */}
      {stage === 'results' && (
        <main className={result.found > 0 ? 'px-4 pb-32' : 'px-4 pb-8'}>
          <section className="rounded-2xl bg-ink p-5 text-paper" aria-label="BookFinder result">
            <p className="eyebrow text-mute">
              {childFirstName}&rsquo;s {parent.class} list
            </p>
            <h1 className="display mt-3 text-[84px]">
              {result.found} of {result.total}
              <br />
              <span className="text-accent">found</span>
            </h1>
            <div className="mt-5 border-t border-paper/20 pt-4">
              <p className="text-[20px] font-extrabold leading-snug">
                Pay {naira(result.toPay)}, not{' '}
                <s className="font-semibold text-mute decoration-2">{naira(result.listTotal)}</s>
              </p>
              <p className="eyebrow mt-4 text-mute">You keep</p>
              <p className="display mt-1.5 text-[64px] tabular-nums text-accent" aria-hidden="true">
                {naira(keep)}
              </p>
              <p className="sr-only">You keep {naira(result.saved)}</p>
            </div>
          </section>

          {result.found === 0 && (
            <div className="card mt-4 p-5">
              <p className="text-[17px] font-extrabold">No copies nearby yet</p>
              <p className="mt-1 text-[14px] leading-snug text-dim">
                None of these books are with families or schools near you right now. Check again
                at the end of term, when books are handed in.
              </p>
            </div>
          )}

          {foundItems.length > 0 && (
            <>
              <h2 className="eyebrow mt-7 px-1 text-dim">Found nearby · {foundItems.length}</h2>
              <ul className="mt-3 space-y-3">
                {foundItems.map((item, i) => (
                  <li key={item.title} className="rise" style={{ animationDelay: `${i * 60}ms` }}>
                    <button
                      type="button"
                      onClick={() => setSheet({ type: 'book', item })}
                      aria-label={`${item.title}. ${item.where}, ${item.distance_km} kilometres away. See pickup details`}
                      className="press card flex w-full items-start gap-3 p-4 text-left"
                    >
                      <TickBadge size={24} />
                      <span className="min-w-0 flex-1">
                        <span className="block text-[17px] font-extrabold leading-tight">{item.title}</span>
                        <span className="mt-1.5 block text-[14px] font-semibold leading-snug">
                          {item.where}
                        </span>
                        <span className="mt-2.5 flex items-center gap-2.5">
                          <span className="chip">{cap(item.condition)} condition</span>
                          <span className="text-[13px] font-semibold text-dim">
                            {item.distance_km} km away
                          </span>
                        </span>
                        <span className="mt-2.5 flex items-center gap-1.5 text-[13px] text-dim">
                          <MapPin size={14} strokeWidth={2.25} className="shrink-0" aria-hidden="true" />
                          Pick up at the school office
                        </span>
                      </span>
                      <span className="shrink-0 text-right">
                        <span className="eyebrow block text-dim">Save</span>
                        <span className="mt-1 block font-display text-[22px] leading-none">
                          {naira(item.price_saved)}
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}

          {buyItems.length > 0 && (
            <>
              <h2 className="eyebrow mt-7 px-1 text-dim">Buy new · {buyItems.length}</h2>
              <ul className="card mt-3 divide-y divide-line">
                {buyItems.map((item) => (
                  <li key={item.title} className="flex items-center gap-3 px-4 py-3.5">
                    <div className="min-w-0 flex-1">
                      <p className="text-[16px] font-semibold leading-tight text-dim">{item.title}</p>
                      <p className="mt-1 text-[13px] text-dim">No copy nearby yet</p>
                    </div>
                    <span className="chip border-mute text-dim">Buy new</span>
                    <span className="w-[68px] shrink-0 text-right font-display text-[20px] leading-none text-dim">
                      {naira(item.price)}
                    </span>
                  </li>
                ))}
              </ul>
            </>
          )}

          <div className="mt-7">
            <ImpactStrip />
          </div>
          <div className="mt-7">
            <ComingNext />
          </div>
          <button type="button" className="btn btn-line mt-4 w-full" onClick={startAgain}>
            <RotateCcw size={18} strokeWidth={2.5} aria-hidden="true" />
            Check another list
          </button>

          {result.found > 0 && (
            <div className="fixed inset-x-0 bottom-0 z-30 mx-auto flex w-full max-w-[420px] items-center gap-3 border-t-[1.5px] border-ink bg-paper px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3">
              <div className="min-w-0">
                <p className="eyebrow text-dim">You keep</p>
                <p className="mt-1 font-display text-[26px] leading-none">{naira(result.saved)}</p>
              </div>
              {reserved ? (
                <button
                  type="button"
                  className="btn btn-ink ml-auto"
                  onClick={() => setSheet({ type: 'reserved' })}
                >
                  <TickBadge size={20} />
                  Reserved
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn-accent ml-auto"
                  onClick={() => {
                    setReserved(true)
                    setSheet({ type: 'reserved' })
                  }}
                >
                  Reserve these books
                </button>
              )}
            </div>
          )}
        </main>
      )}

      {/* ---------- Confirmation cards ---------- */}
      {sheet?.type === 'reserved' && (
        <Sheet label="Books reserved" onClose={() => setSheet(null)}>
          <TickBadge size={44} />
          <h2 className="display mt-4 text-[48px]">
            {result.found} {result.found === 1 ? 'book' : 'books'}
            <br />
            reserved.
          </h2>
          <p className="eyebrow mt-5 text-dim">Collect at</p>
          <p className="mt-1.5 text-[20px] font-extrabold leading-snug">
            {parentSchoolName} office
          </p>
          <p className="mt-2 flex gap-2 text-[14px] leading-snug text-dim">
            <ShieldCheck size={18} strokeWidth={2.25} className="mt-px shrink-0" aria-hidden="true" />
            The school office hands the books over. Nobody&rsquo;s home address is shared.
          </p>
          <button type="button" className="btn btn-ink mt-6 w-full" onClick={() => setSheet(null)}>
            Done
          </button>
        </Sheet>
      )}

      {sheet?.type === 'book' && (
        <Sheet label={sheet.item.title} onClose={() => setSheet(null)}>
          <p className="eyebrow text-dim">Found nearby</p>
          <h2 className="display mt-2 text-[40px]">{sheet.item.title}</h2>
          <dl className="mt-5 divide-y divide-line border-y border-line text-[15px]">
            {[
              ['Where', sheet.item.where],
              ['Distance', `${sheet.item.distance_km} km away`],
              [
                'Condition',
                `${cap(sheet.item.condition)}, about ${sheet.item.years_left} years of use left`,
              ],
              ['Pickup', 'Pick up at the school office'],
            ].map(([term, value]) => (
              <div key={term} className="flex justify-between gap-4 py-3">
                <dt className="text-dim">{term}</dt>
                <dd className="text-right font-extrabold">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 flex gap-2 text-[13px] leading-snug text-dim">
            <ShieldCheck size={18} strokeWidth={2.25} className="mt-px shrink-0" aria-hidden="true" />
            You never see a family&rsquo;s address and they never see yours. Books change hands at
            the school office.
          </p>
          <button type="button" className="btn btn-ink mt-6 w-full" onClick={() => setSheet(null)}>
            Close
          </button>
        </Sheet>
      )}
    </>
  )
}
