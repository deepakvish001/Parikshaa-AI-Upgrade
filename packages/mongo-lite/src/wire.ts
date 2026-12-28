import { BSON } from "bson";
import type { Socket } from "node:net";
import { type Doc, put, take } from "./values.js";

// MongoDB's wire protocol, the part today's drivers use: OP_MSG for everything, and OP_QUERY for the first greeting alone.

const OP_REPLY = 1;
const OP_QUERY = 2004;
const OP_MSG = 2013;
const MORE_TO_COME = 2;
export const MAX_MESSAGE = 48_000_000;

export interface Message {
  id: number;
  op: number;
  /** False for a write that wants no answer (`w: 0`). */
  answer: boolean;
  body: Doc;
}

const READ = { promoteLongs: false, promoteBuffers: false, bsonRegExp: true, promoteValues: true } as const;
const readDoc = (bytes: Uint8Array): Doc => take(BSON.deserialize(bytes, READ)) as Doc;

function parse(m: Buffer): Message {
  const id = m.readInt32LE(4);
  const op = m.readInt32LE(12);
  if (op === OP_QUERY) {
    let at = 20;
    const end = m.indexOf(0, at);
    const db = m.toString("utf8", at, end).split(".")[0]!;
    at = end + 9;
    const body = readDoc(m.subarray(at, at + m.readInt32LE(at)));
    return { id, op, answer: true, body: { $db: db, ...((body["$query"] as Doc | undefined) ?? body) } };
  }
  if (op !== OP_MSG) throw new Error(`a message of a kind this server does not speak (opcode ${op})`);
  const flags = m.readUInt32LE(16);
  const last = m.length - (flags & 1 ? 4 : 0);
  let body: Doc = {};
  const lists: [string, Doc[]][] = [];
  let at = 20;
  while (at < last) {
    const section = m[at++];
    const size = m.readInt32LE(at);
    if (size < 5 || at + size > last) throw new Error("a message section with a wrong length");
    if (section === 0) body = readDoc(m.subarray(at, at + size));
    else if (section === 1) {
      const stop = at + size;
      const nul = m.indexOf(0, at + 4);
      const name = m.toString("utf8", at + 4, nul);
      const docs: Doc[] = [];
      for (let p = nul + 1; p < stop; ) {
        const n = m.readInt32LE(p);
        if (n < 5 || p + n > stop) throw new Error("a document with a wrong length");
        docs.push(readDoc(m.subarray(p, p + n)));
        p += n;
      }
      lists.push([name, docs]);
    } else throw new Error(`a message section of an unknown kind (${section})`);
    at += size;
  }
  for (const [name, docs] of lists) put(body, name, docs);
  return { id, op, answer: !(flags & MORE_TO_COME), body };
}

let nextId = 1;

export function reply(to: Message, body: Doc): Buffer {
  const doc = BSON.serialize(body, { ignoreUndefined: true });
  const query = to.op === OP_QUERY;
  const head = Buffer.alloc(query ? 36 : 21);
  head.writeInt32LE(head.length + doc.length, 0);
  head.writeInt32LE(nextId++ & 0x7fffffff, 4);
  head.writeInt32LE(to.id, 8);
  head.writeInt32LE(query ? OP_REPLY : OP_MSG, 12);
  if (query) {
    head.writeInt32LE(8, 16);
    head.writeInt32LE(1, 32);
  }
  return Buffer.concat([head, doc]);
}

/** Cuts what a socket sends into messages. */
export function onMessages(socket: Socket, got: (m: Message) => void, bad: (e: Error) => void): void {
  let parts: Buffer[] = [];
  let have = 0;
  let want = 4;
  socket.on("data", (chunk: Buffer) => {
    parts.push(chunk);
    have += chunk.length;
    try {
      while (have >= want) {
        const all = parts.length === 1 ? parts[0]! : Buffer.concat(parts, have);
        parts = [all];
        const size = all.readInt32LE(0);
        if (size < 16 || size > MAX_MESSAGE) throw new Error("a message with a wrong length");
        want = size;
        if (have < size) break;
        // A copy: what the values keep must not hold on to the whole chunk, nor share it.
        const message = Buffer.from(all.subarray(0, size));
        parts = have > size ? [all.subarray(size)] : [];
        have -= size;
        want = 4;
        got(parse(message));
      }
    } catch (e) {
      bad(e as Error);
    }
  });
}
