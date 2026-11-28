import express from 'express';
import qr from 'qr-image';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));


app.use(express.static(path.join(__dirname, 'public')));


app.get('/generate', (req, res) => {
  const url = req.query.url;
  if (!url) {
    return res.status(400).send('URL is required');
  }

  const qr_png = qr.image(url, { type: 'png' });
  res.type('png');
  qr_png.pipe(res);
});

app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});