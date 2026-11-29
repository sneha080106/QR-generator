# QR Code Generator

A small web app that turns any URL into a QR code. Type a link, click **Generate QR Code**, and download the result as a PNG.

Built with Node.js, Express and [`qr-image`](https://www.npmjs.com/package/qr-image), with a plain HTML/CSS/JavaScript frontend.

## Features

- Generate a QR code from any URL or text
- Instant preview in the browser
- One-click **Download PNG**
- Simple REST endpoint (`/generate?url=...`) that returns the QR image directly
- Clean, responsive single-card UI

## Tech Stack

| Layer    | Technology                          |
| -------- | ----------------------------------- |
| Backend  | Node.js, Express 5 (ES modules)     |
| QR logic | `qr-image`                          |
| Frontend | HTML, CSS, vanilla JavaScript       |

## Project Structure

```
qr-generator/
├── public/
│   ├── index.html     # UI: input, button, QR preview, download link
│   ├── style.css      # Styling
│   └── script.js      # Calls /generate and shows the image
├── server.js          # Express server + /generate endpoint
├── qrcode.png         # Sample generated QR code
├── package.json
└── package-lock.json
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer (required by Express 5)
- npm

### Installation

```bash
git clone https://github.com/sneha080106/qr-generator.git
cd qr-generator
npm install
```

### Run

```bash
node server.js
```

Then open **http://localhost:3000** in your browser.

## Usage

1. Enter a URL, for example `https://github.com`.
2. Click **Generate QR Code**.
3. Scan the QR code from the preview, or click **Download PNG** to save it.

## API

### `GET /generate`

Returns a PNG image of the QR code.

| Query param | Type   | Required | Description                 |
| ----------- | ------ | -------- | --------------------------- |
| `url`       | string | Yes      | The URL or text to encode   |

**Example**

```
http://localhost:3000/generate?url=https%3A%2F%2Fgithub.com
```

**Responses**

- `200 OK`: PNG image (`Content-Type: image/png`)
- `400 Bad Request`: `URL is required` (when `url` is missing)

You can also save a QR code from the terminal:

```bash
curl "http://localhost:3000/generate?url=https://github.com" -o qrcode.png
```

## How It Works

1. The frontend reads the URL from the input box and builds `/generate?url=<encoded url>`.
2. That address is set as the `src` of the preview image and the `href` of the download link.
3. The Express server uses `qr-image` to render the QR code as a PNG and streams it back in the response.

## Notes

- The server runs on port `3000` (set in `server.js`).
- There is no automated test suite yet.

## License

ISC
