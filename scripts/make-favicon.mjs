// Generates public/favicon.ico (PNG-in-ICO) and public/favicon.svg — a white
// geometric "M" on the MIRRIN blue. Run: node scripts/make-favicon.mjs
import { deflateSync } from "node:zlib";
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

// 8x8 pixel "M" scaled to fill a 64x64 canvas.
const GLYPH = [
  "X.....X",
  "XX...XX",
  "X.X.X.X",
  "X..X..X",
  "X.....X",
  "X.....X",
  "X.....X",
  "X.....X",
];
const SIZE = 64;
const BLUE = [32, 92, 250]; // #205CFA
const WHITE = [245, 238, 228]; // #F5EEE4

function makePixels() {
  const px = Buffer.alloc(SIZE * SIZE * 4);
  const cell = 6; // 8 cols * 6 = 48px, centered in 64
  const off = (SIZE - 7 * cell) / 2; // glyph is 7 cells wide (6 gaps + 1)
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const i = (y * SIZE + x) * 4;
      const gx = Math.floor((x - off) / cell);
      const gy = Math.floor((y - off) / cell);
      const on =
        gy >= 0 && gy < 8 && gx >= 0 && gx < 7 && GLYPH[gy][gx] === "X";
      const c = on ? WHITE : BLUE;
      px[i] = c[0];
      px[i + 1] = c[1];
      px[i + 2] = c[2];
      px[i + 3] = 255;
    }
  }
  return px;
}

function crc32(buf) {
  let table = crc32.table;
  if (!table) {
    table = crc32.table = new Int32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      table[n] = c;
    }
  }
  let c = 0xffffffff;
  for (const b of buf) c = table[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}

function makePng(px, size) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  const raw = Buffer.alloc(size * (size * 4 + 1));
  for (let y = 0; y < size; y++) {
    raw[y * (size * 4 + 1)] = 0; // no filter
    px.copy(raw, y * (size * 4 + 1) + 1, y * size * 4, (y + 1) * size * 4);
  }
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(raw)),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

const png = makePng(makePixels(), SIZE);
const ico = Buffer.alloc(6 + 16);
ico.writeUInt16LE(0, 0); // reserved
ico.writeUInt16LE(1, 2); // type: icon
ico.writeUInt16LE(1, 4); // count
const entry = ico.subarray(6);
entry[0] = SIZE; // width
entry[1] = SIZE; // height
entry[2] = 0; // palette
entry[3] = 0; // reserved
entry.writeUInt16LE(1, 4); // planes
entry.writeUInt16LE(32, 6); // bpp
entry.writeUInt32LE(png.length, 8);
entry.writeUInt32LE(22, 12); // data offset

const outDir = join(root, "public");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "favicon.ico"), Buffer.concat([ico, png]));
writeFileSync(
  join(outDir, "favicon.svg"),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#205CFA"/><path fill="#F5EEE4" d="M14 46V18h7l7 12 7-12h7v28h-7V30l-7 12-7-12v16z"/></svg>`,
);
console.log("favicon.ico + favicon.svg written");
