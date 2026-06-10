# QR Kod Üretici

A simple, fast web application for generating QR codes. Users type any text or URL into an input field and a black-and-white QR code is generated in real time. The result can be downloaded as a standard 300×300 pixel PNG file named `qrcode.png`.

## Run it locally

1. Clone or download the repository.
2. Open `index.html` directly in a modern web browser.

> No build step or server is required — the app runs entirely in the browser.

TODO: Document any CDN or local copy of `qrcode.js` that must be present before opening the file.

## Features

- **Real-time QR generation** — the QR code updates automatically with every keystroke.
- **Text / URL input** — accepts any plain text or URL in a single input field.
- **300×300 px PNG download** — clicking the download button saves the QR code as `qrcode.png` via HTML5 Canvas → data-URI.
- **Empty-input validation** — displays a warning when the input field is blank.
- **Minimalist, centered layout** — clean black-and-white design.
- **Mobile-friendly** — responsive layout that renders correctly on small screens.
- **Automated tests** — basic library tests located in `test/lib.test.js`.

TODO: Describe how to run the tests in `test/lib.test.js` (test runner and command unknown).