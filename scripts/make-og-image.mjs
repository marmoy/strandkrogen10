// Builds public/og.jpg (1200x630), the preview picture shown when the site is shared in chats and social media.
// Run: node scripts/make-og-image.mjs
import sharp from 'sharp';
const W = 1200, H = 630;
const text = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0.45" stop-color="#0b2f3d" stop-opacity="0"/><stop offset="1" stop-color="#0b2f3d" stop-opacity="0.78"/>
  </linearGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  <text x="64" y="${H - 118}" font-family="Nunito Sans, Helvetica, Arial, sans-serif" font-size="72" font-weight="800" fill="#fff">Strandkrogen 10</text>
  <text x="66" y="${H - 62}" font-family="Nunito Sans, Helvetica, Arial, sans-serif" font-size="36" font-weight="600" fill="#e8f3f6">Guest guide · Hasmark Strand, Funen</text>
</svg>`;
// Two photos side by side: the indoor pool and the hot tub, with a thin white gap.
const L = 760, GAP = 6;
const left = await sharp('src/assets/import/facilities/swimming-pool/01.jpg').resize(L, H, { fit: 'cover', position: 'centre' }).toBuffer();
const right = await sharp('src/assets/house/outdoor-03.jpg').resize(W - L - GAP, H, { fit: 'cover', position: 'centre' }).toBuffer();
await sharp({ create: { width: W, height: H, channels: 3, background: '#ffffff' } })
  .composite([{ input: left, left: 0, top: 0 }, { input: right, left: L + GAP, top: 0 }, { input: Buffer.from(text) }])
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile('public/og.jpg');
console.log('wrote public/og.jpg');
