import { readFileSync } from "node:fs";
import { crc32, deflateSync } from "node:zlib";

const ends = ["City Bus Stand", "Chamundi Hill", "Hebbal", "Vijayanagar", "Kuvempunagar", "Bogadi", "Srirampura"];
const two = (n) => String(n).padStart(2, "0");
const time = (minutes) => `${two(Math.floor(minutes / 60))}:${two(minutes % 60)}`;

// Every trip of 80 routes, from 06:00 on.
const timetable = Array.from({ length: 80 }, (_, i) => ({
  route: String(101 + i),
  from: ends[i % 7],
  to: ends[(i + 3) % 7],
  trips: Array.from({ length: 60 }, (_, trip) => time(360 + (i % 11) + trip * 16)),
}));

const stop = { code: "KRC", name: "KR Circle", next: [{ route: "101", at: "18:42" }, { route: "119", at: "18:50" }] };

const lines = timetable.map((_, i) => `<line x1="${i * 5}" y1="0" x2="${400 - i * 3}" y2="300" stroke="teal"/>`);
const map = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">${lines.join("")}</svg>`;

// A small photo of the bus stand: a real PNG, and a PNG is packed inside already.
function photo(size) {
  const rows = Buffer.alloc(size * (size * 3 + 1));
  for (let i = 0, n = 7; i < rows.length; i++) {
    n = (n * 1103515245 + 12345) % 2147483648;
    rows[i] = i % (size * 3 + 1) === 0 ? 0 : n >> 16;
  }
  const part = (name, data) => {
    const inside = Buffer.concat([Buffer.from(name), data]);
    const length = Buffer.alloc(4);
    const sum = Buffer.alloc(4);
    length.writeUInt32BE(data.length);
    sum.writeUInt32BE(crc32(inside));
    return Buffer.concat([length, inside, sum]);
  };
  const head = Buffer.from([0, 0, 0, size, 0, 0, 0, size, 8, 2, 0, 0, 0]);
  const start = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  return Buffer.concat([start, part("IHDR", head), part("IDAT", deflateSync(rows)), part("IEND", Buffer.alloc(0))]);
}

// Each address with its type and its body: a text, or a Buffer for the photo.
export const answers = {
  "/timetable": { type: "application/json; charset=utf-8", body: JSON.stringify(timetable) },
  "/stops/KRC": { type: "application/json; charset=utf-8", body: JSON.stringify(stop) },
  "/map.svg": { type: "image/svg+xml", body: map },
  "/photo.png": { type: "image/png", body: photo(40) },
  "/notice": { type: "text/plain; charset=utf-8", body: readFileSync("notice.txt", "utf8") },
  "/rules": { type: "text/plain; charset=utf-8", body: readFileSync("rules.txt", "utf8") },
};
