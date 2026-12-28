import { Router } from "express";
import { readdir, stat } from "node:fs/promises";
import { request } from "node:http";
import { setTimeout as rest } from "node:timers/promises";
import { count } from "./book.js";

// Stands in for a taluk office on a slow line. It sends a long register piece by piece, and sends the next piece
// only when it sees that something new has come into registers/. After a second without that it gives up.
const NAMES = ["Anil Kapoor|India", "श्रद्धा नायर|India", "Mary Kurian|India", "राजेश कुलकर्णी|India", "Ngoc Tran|Vietnam", "ലക്ഷ്മി മേനോൻ|India", "Zoë Brandt|Germany"];

function guestLine(no) {
  const [name, country] = NAMES[no % NAMES.length].split("|");
  const day = String((no % 30) + 1).padStart(2, "0");
  return `2026-11-${day}|Homestay ${(no % 640) + 1}|${name}|${1000 + no}|${country}\n`;
}

// Every 50th line is a guest who has been here before: line 50 is guest 1, line 100 is guest 2.
const longRegister = (guests) => Array.from({ length: guests }, (_, i) => guestLine((i + 1) % 50 === 0 ? (i + 1) / 50 : i + 1));

function cut(lines, bytes) {
  if (!bytes) return Array.from({ length: Math.ceil(lines.length / 40) }, (_, i) => Buffer.from(lines.slice(i * 40, i * 40 + 40).join("")));
  const all = Buffer.from(lines.join(""));
  return Array.from({ length: Math.ceil(all.length / bytes) }, (_, i) => all.subarray(i * bytes, (i + 1) * bytes));
}

async function onShelf() {
  const names = await readdir("registers");
  const sizes = await Promise.all(names.map((name) => stat(`registers/${name}`).then((file) => `${name} ${file.size}`, () => "")));
  return sizes.sort().join();
}

async function somethingNew(before) {
  for (let i = 0; i < 200; i += 1) {
    if ((await onShelf()) !== before) return true;
    await rest(5);
  }
  return false;
}

async function send({ month, guests, bytes, hangUpAfter, claim }) {
  const pieces = cut(longRegister(guests), bytes);
  const length = claim ?? pieces.reduce((sum, piece) => sum + piece.length, 0);
  const path = `/api/registers/${month}`;
  const call = request({ host: "127.0.0.1", port: process.env.PORT, path, method: "POST", headers: { "content-type": "text/plain; charset=utf-8", "content-length": length } });
  const answered = new Promise((resolve) => {
    call.on("error", () => resolve({ status: 0 }));
    call.on("response", async (res) => {
      let text = "";
      for await (const part of res.setEncoding("utf8")) text += part;
      resolve({ status: res.statusCode, answer: JSON.parse(text) });
    });
  });

  if (claim) {
    call.write(pieces[0]);
    const said = await Promise.race([answered, rest(1000, { status: 0 })]);
    call.destroy();
    return said;
  }

  for (const [i, piece] of pieces.entries()) {
    const before = await onShelf();
    call.write(piece);
    if (i === pieces.length - 1) break;
    const arrived = await somethingNew(before);
    if (!arrived || i + 1 === hangUpAfter) {
      call.destroy();
      return arrived ? { hungUpAfter: i + 1 } : { gaveUpAfter: i + 1 };
    }
  }
  call.end();
  const said = await answered;
  const back = await fetch(`http://127.0.0.1:${process.env.PORT}${path}`);
  return { ...said, same: Buffer.from(await back.arrayBuffer()).equals(Buffer.concat(pieces)) };
}

export const ops = Router();

ops.get("/", (req, res) => res.json(count));
ops.post("/send", async (req, res) => {
  res.json(await send({ month: "2026-11", guests: 200, ...req.body }));
});
