# BookBridge demo app

A phone-sized web app that shows the two sides of BookBridge:

- **BookFinder (parent):** photograph a school book list, see which books are already nearby, and reserve them.
- **School (teacher):** see how many books are safe to hand out today, scan a book and rate its condition, and pass books to the next class.

Everything runs in the browser. There is no backend, no sign-in and no API key. **All schools, families and books are made up** (see `sample-data/README-sample-data.md`).

## Run it locally

You need Node.js 20 or newer.

```bash
cd app
npm install
npm run dev
```

Open the address it prints (usually http://localhost:5173). To see it at phone size on a computer, open the browser's developer tools and pick a phone in the device toolbar.

To try it on a real phone on the same Wi-Fi, run `npm run dev -- --host` and open the "Network" address. The camera only works on `https` or `localhost`, so on a phone the QR scanner needs the deployed (https) version. "Snap the book list" works either way.

Other commands:

| Command | What it does |
| --- | --- |
| `npm run build` | Builds the site into `dist/` |
| `npm run preview` | Serves the built site locally |
| `npm run check` | Checks the app's two rules against the demo data (7 of 10 found, pay N19,000; 40 books safe to hand out) |

## Deploy on Vercel

1. In Vercel, choose **Add New > Project** and import this GitHub repository.
2. Set **Root Directory** to `app`.
3. Leave the rest as detected: Framework **Vite**, build command `npm run build`, output directory `dist`.
4. Deploy. No environment variables are needed.

## Demo flow

**Parent**

1. Home: tap **I'm a parent**.
2. Tap **Snap the book list** and photograph `sample-data/demo_book_list.png` (print it, or show it on a second screen). **Upload a photo** does the same from a saved picture.
3. The app reads the titles from the photo. Tap a title to fix it, or the cross to remove it.
4. Tap **Find these books**. The result is 7 of 10 found: pay N19,000, not N62,000, and keep N43,000.
5. Tap a found book to see the distance and the pickup point. Tap **Reserve these books** for the confirmation.

If the photo can't be read, tap **Use sample list**. It loads the same 10 titles without the camera.

**School**

1. Home: tap **I'm a school**. The big number is 40 Mathematics 5 books safe to hand out today.
2. Tap **Scan a book** and point the camera at `public/demo-qr-mathematics-5.svg` (open it on a second screen). No camera or no QR code? Pick the title from the list under the camera.
3. Choose the teacher's rating (Good, Fair or Poor) and tap **Save rating**.
4. Tap **Pass books to the next class** and confirm.

## How it works

| File | What it does |
| --- | --- |
| `src/lib/bookfinder.js` | The matching rule: copies not in poor condition, the child's own school first, then the nearest |
| `src/lib/school.js` | The "safe to hand out" rule: usable copies (good + fair) minus next year's pupils x 1.10 |
| `src/lib/titles.js` | Matches each line read from the photo to a title on the list (Fuse.js) |
| `src/lib/ocr.js` | Reads text from the photo in the browser (Tesseract.js) |
| `src/screens/` | The three screens: Home, BookFinder, School |
| `scripts/check-data.mjs` | The check behind `npm run check` |
| `scripts/make-demo-qr.mjs` | Rebuilds the sample QR code |

The app reads `sample-data/bookbridge_demo_data.json` directly, so changing that file changes the app.

## Things to know

- **Privacy:** the app never shows a family's location or address. It shows only the distance, and pickup is always at the school office.
- **The condition rating is the teacher's**, chosen by hand. The app does not rate condition from a photo.
- **First photo needs the internet:** the text reader (about 5 MB) downloads from a public CDN the first time, then the browser keeps it.
- **Nothing is saved:** reservations, ratings and passed-on books reset when the page reloads.
- **Fonts and colours** match the pitch deck: Anton and Archivo, ink `#121412`, off-white `#F3EFE6`, orange `#FF5B2E`. Small grey text on the off-white background uses a darker grey (`#5E5C55`) than the deck's `#8E8C84` so it passes WCAG AA contrast.
