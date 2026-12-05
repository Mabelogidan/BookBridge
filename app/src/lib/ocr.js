// Reads text from a photo in the browser with Tesseract.js.
// The library and its English language data are loaded the first time they
// are needed, then reused. Before reading, a copy of the photo has its light
// evened out (see flatten.js); the photo shown on screen is left as it is.

import { flattenCanvas } from './flatten.js'

let workerPromise = null
let onProgress = null

/** Start loading the reader early so the first photo is read faster. */
export function warmUpOcr() {
  if (!workerPromise) {
    workerPromise = import('tesseract.js').then(({ createWorker }) =>
      createWorker('eng', 1, {
        logger: (m) => {
          if (m.status === 'recognizing text' && onProgress) onProgress(m.progress)
        },
      }),
    )
    workerPromise.catch(() => {
      workerPromise = null
    })
  }
  return workerPromise
}

const withTimeout = (promise, ms) =>
  Promise.race([
    promise,
    new Promise((_, reject) => setTimeout(() => reject(new Error('Reading took too long')), ms)),
  ])

/** A flattened copy of a canvas for reading. Anything else is read as it is. */
function forReading(image) {
  if (typeof HTMLCanvasElement === 'undefined' || !(image instanceof HTMLCanvasElement)) return image
  try {
    const copy = document.createElement('canvas')
    copy.width = image.width
    copy.height = image.height
    copy.getContext('2d').drawImage(image, 0, 0)
    return flattenCanvas(copy)
  } catch {
    return image
  }
}

/** Read the text in an image (canvas, file or URL). */
export async function readText(image, progress) {
  onProgress = progress
  try {
    const worker = await withTimeout(warmUpOcr(), 45000)
    const { data } = await withTimeout(worker.recognize(forReading(image)), 45000)
    return data.text || ''
  } finally {
    onProgress = null
  }
}

/**
 * Shrink a phone photo before reading it. Big photos are slow to read and a
 * book list is still sharp at 1600px. Returns a canvas.
 */
export async function prepareImage(file, maxSide = 1600) {
  let source
  try {
    source = await createImageBitmap(file, { imageOrientation: 'from-image' })
  } catch {
    source = await new Promise((resolve, reject) => {
      const img = new Image()
      img.onload = () => resolve(img)
      img.onerror = () => reject(new Error('Could not open that image'))
      img.src = URL.createObjectURL(file)
    })
  }
  const scale = Math.min(1, maxSide / Math.max(source.width, source.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(source.width * scale)
  canvas.height = Math.round(source.height * scale)
  canvas.getContext('2d').drawImage(source, 0, 0, canvas.width, canvas.height)
  return canvas
}
