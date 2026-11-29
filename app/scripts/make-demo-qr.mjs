// Writes the sample QR code used in the school demo: public/demo-qr-mathematics-5.svg
// Run with: node scripts/make-demo-qr.mjs
import { writeFileSync } from 'node:fs'
import QRCode from 'qrcode'

const text = 'BOOKBRIDGE-DEMO:C001' // copy C001 is a Mathematics 5 book in the demo data
const qr = await QRCode.toString(text, { type: 'svg', margin: 0, errorCorrectionLevel: 'M' })
const inner = qr.replace(/<\?xml[^>]*>/, '').replace(/<svg[^>]*>/, '').replace('</svg>', '')
const size = Number(/viewBox="0 0 (\d+)/.exec(qr)[1])
const pad = 4
const total = size + pad * 2
// The caption is kept short and on two lines so it fits inside the card.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total + 10.5}">
  <title>Sample BookBridge QR code for Mathematics 5 (made up for the demo)</title>
  <rect width="100%" height="100%" fill="#F3EFE6"/>
  <g transform="translate(${pad} ${pad})">${inner}</g>
  <text x="${total / 2}" y="${total + 2.4}" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="2.6" fill="#121412">Mathematics 5</text>
  <text x="${total / 2}" y="${total + 5.4}" text-anchor="middle" font-family="Arial, sans-serif" font-size="1.5" fill="#5E5C55">Sample QR code, made up</text>
  <text x="${total / 2}" y="${total + 7.6}" text-anchor="middle" font-family="Arial, sans-serif" font-size="1.5" fill="#5E5C55">for the BookBridge demo</text>
</svg>
`
writeFileSync(new URL('../public/demo-qr-mathematics-5.svg', import.meta.url), svg)
console.log('wrote public/demo-qr-mathematics-5.svg for', text)
