# QR Kod Üretici

A simple, fast QR code generator web application. Users enter any text or URL into the input field and a black-and-white QR code is generated in real time. The result can be downloaded as a PNG file. The UI is built around Google's colour palette — blue, red, yellow, and green — for a clean, modern, and mobile-friendly experience.

## Run it locally

1. Clone or download the repository.
2. Open `index.html` directly in a web browser.

> TODO: document any local server or dependency installation steps if required.

## Features

- **Real-time QR generation** — the QR code updates automatically as you type, with no button press needed.
- **PNG download** — exports the generated QR code as a PNG image via HTML5 Canvas.
- **Google-themed UI** — title in Google Blue (`#4285F4`), download button with a Google Red (`#EA4335`) → orange gradient, and a coloured border/glow effect on the input field using all four Google brand colours.
- **Input focus styling** — the input field highlights with a blue focus accent on interaction.
- **Minimalist, centred layout** — clean card-style design on a light grey (`#F8F9FA`) background with dark grey (`#202124`) text.
- **Mobile responsive** — layout adapts cleanly to small screens.
- **QR code library** — QR codes are generated client-side using the `qrcode.js` library; no server required.