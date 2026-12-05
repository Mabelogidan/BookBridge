// Evens out the light on a phone photo of a book list before it is read.
// A photo taken under a bulb or by a window is brighter on one side, and a
// shadow can fall across the page. Dividing each pixel by the brightness of
// the paper around it (a heavily blurred copy) makes the page evenly white and
// the print evenly dark, then the contrast is stretched. Plain JavaScript, so
// it runs on any phone and can be tested outside the browser.

/** Grey values (0-255) from RGBA pixel data. */
export function toGrey(rgba) {
  const grey = new Float32Array(rgba.length / 4)
  for (let i = 0, j = 0; j < grey.length; i += 4, j++) {
    grey[j] = 0.299 * rgba[i] + 0.587 * rgba[i + 1] + 0.114 * rgba[i + 2]
  }
  return grey
}

// One pass of a running-sum box blur along rows (step 1) or columns (step width).
function boxPass(src, dst, width, height, radius, horizontal) {
  const lines = horizontal ? height : width
  const len = horizontal ? width : height
  const step = horizontal ? 1 : width
  for (let l = 0; l < lines; l++) {
    const start = horizontal ? l * width : l
    let sum = 0
    for (let k = -radius; k <= radius; k++) sum += src[start + Math.min(len - 1, Math.max(0, k)) * step]
    for (let p = 0; p < len; p++) {
      dst[start + p * step] = sum / (2 * radius + 1)
      const out = Math.max(0, p - radius)
      const inn = Math.min(len - 1, p + radius + 1)
      sum += src[start + inn * step] - src[start + out * step]
    }
  }
}

/** Blur close to a Gaussian: three box passes each way. */
export function blur(grey, width, height, radius) {
  let a = Float32Array.from(grey)
  let b = new Float32Array(grey.length)
  for (let pass = 0; pass < 3; pass++) {
    boxPass(a, b, width, height, radius, true)
    boxPass(b, a, width, height, radius, false)
  }
  return a
}

/** Flatten the light and stretch the contrast. Returns grey values 0-255. */
export function flattenGrey(grey, width, height) {
  const radius = Math.max(8, Math.round(Math.max(width, height) / 64))
  const paper = blur(grey, width, height, radius)
  const flat = new Float32Array(grey.length)
  for (let i = 0; i < grey.length; i++) flat[i] = Math.min(255, (grey[i] / Math.max(1, paper[i])) * 255)
  // Stretch so the darkest 1% is black and the lightest 1% is white.
  const hist = new Uint32Array(256)
  for (let i = 0; i < flat.length; i++) hist[flat[i] | 0]++
  const cut = flat.length * 0.01
  let lo = 0, hi = 255, seen = 0
  for (let v = 0; v < 256; v++) { seen += hist[v]; if (seen > cut) { lo = v; break } }
  seen = 0
  for (let v = 255; v >= 0; v--) { seen += hist[v]; if (seen > cut) { hi = v; break } }
  const range = Math.max(1, hi - lo)
  const out = new Uint8ClampedArray(flat.length)
  for (let i = 0; i < flat.length; i++) out[i] = ((flat[i] - lo) / range) * 255
  return out
}

/** Flatten a canvas in place (used by prepareImage). */
export function flattenCanvas(canvas) {
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  const { width, height } = canvas
  const image = ctx.getImageData(0, 0, width, height)
  const out = flattenGrey(toGrey(image.data), width, height)
  const px = image.data
  for (let i = 0, j = 0; j < out.length; i += 4, j++) {
    px[i] = px[i + 1] = px[i + 2] = out[j]
    px[i + 3] = 255
  }
  ctx.putImageData(image, 0, 0)
  return canvas
}
