import { createHash } from "node:crypto";
import { promisify } from "node:util";
import { brotliCompress, constants } from "node:zlib";
import type { FastifyReply, FastifyRequest } from "fastify";
import type { ProblemStats } from "@parikshaa/store";
import type { OrgId } from "@parikshaa/core";
import { etagMatches, etagOf } from "./content-view.js";

/**
 * The problem set as it goes out, written once and not once a learner (31 Dec 2026). A site's DSA page lists some 8,000
 * problems, 3.7 MB: working it out, checking it against its schema and compressing it held the process for some 60 ms a
 * visitor, and forty at once waited five seconds, with everyone else behind them. It is every learner's alike but for
 * one word a problem, their own standing. So the text is kept, with the place of that word in it, and a learner's is that text
 * with their few words put in; one who has solved nothing, or not signed in, gets it as it was compressed.
 *
 * What it is made of decides its key (practice.ts): the published problems, the counts, which companies are shown,
 * the page and the reading language. When any of those moves, it is written again. A learner's standing is
 * never kept.
 */

const compress = promisify(brotliCompress);

/** A problem's own standing, as the text has it for nobody. */
const NOBODY = '"status":null';

interface Written {
  readonly text: string;
  readonly hash: string;
  /** Where each problem's {@link NOBODY} begins, by its id. */
  readonly places: ReadonlyMap<string, number>;
  compressed: Buffer | null;
}

export type Standing = "solved" | "attempted";

/** One answer: its tag, what it says, and, when it is nobody's in particular, that compressed already. */
export interface ListAnswer {
  readonly hash: string;
  readonly compressed: Buffer | null;
  text(): string;
}

/** The letters kept in all: a dozen of the longest page of the largest site (some 4 million), or many of its pieces. */
const KEPT_LETTERS = 48_000_000;

export class WrittenLists {
  readonly #kept = new Map<string, Written>();
  readonly #most: number;
  #letters = 0;

  constructor(most = KEPT_LETTERS) {
    this.#most = most;
  }

  /**
   * The list under this key, with a learner's standing put in. `write` gives each problem's id with its JSON, whose
   * `status` is null, and what stands after the list; it is asked only when the key is new.
   */
  of(key: string, standing: ReadonlyMap<string, Standing>, write: () => { readonly problems: Iterable<readonly [id: string, json: string]>; readonly rest: string }): ListAnswer {
    let written = this.#kept.get(key);
    if (written === undefined) {
      written = this.#write(write());
      this.#letters += written.text.length;
    } else this.#kept.delete(key);
    // Put back last: the first of the map is the one used longest ago.
    this.#kept.set(key, written);
    for (const [oldest, { text }] of this.#kept) {
      if (this.#letters <= this.#most || oldest === key) break;
      this.#kept.delete(oldest);
      this.#letters -= text.length;
    }
    const { text, hash, places, compressed } = written;
    const own = [...standing].flatMap(([id, status]) => (places.has(id) ? [[places.get(id)!, status] as const] : [])).sort((a, b) => a[0] - b[0]);
    if (own.length === 0) return { hash, compressed, text: () => text };
    return {
      hash: createHash("sha256").update(hash).update(own.map(([at, status]) => `${at}${status}`).join()).digest("base64url"),
      compressed: null,
      text: () => {
        const parts: string[] = [];
        let from = 0;
        for (const [at, status] of own) {
          parts.push(text.slice(from, at), `"status":"${status}"`);
          from = at + NOBODY.length;
        }
        return parts.join("") + text.slice(from);
      },
    };
  }

  #write({ problems, rest }: { readonly problems: Iterable<readonly [string, string]>; readonly rest: string }): Written {
    const parts: string[] = [];
    const places = new Map<string, number>();
    let at = '{"problems":['.length;
    for (const [id, json] of problems) {
      // Nowhere else in it: the quotes of a title are escaped in JSON.
      const word = json.indexOf(NOBODY);
      if (word !== -1) places.set(id, at + word);
      parts.push(json);
      at += json.length + 1;
    }
    const text = `{"problems":[${parts.join(",")}]${rest}}`;
    const written: Written = { text, hash: createHash("sha256").update(text).digest("base64url"), places, compressed: null };
    // Off this thread, and better than a passing answer is worth: it is sent many times.
    void compress(text, { params: { [constants.BROTLI_PARAM_QUALITY]: 7, [constants.BROTLI_PARAM_SIZE_HINT]: text.length } }).then(
      (bytes) => {
        written.compressed = bytes;
      },
      () => undefined,
    );
    return written;
  }
}

/** Sends a list as tagged-reply.ts sends the rest: asked for every time, a 304 when the copy they have is this one. */
export function sendList(request: FastifyRequest, reply: FastifyReply, list: ListAnswer): FastifyReply {
  reply.header("etag", `W/${etagOf(list.hash)}`).header("cache-control", "private, no-cache").header("vary", "authorization, accept-encoding");
  if (etagMatches(request.headers["if-none-match"], list.hash)) return reply.code(304).send();
  reply.code(200).type("application/json; charset=utf-8");
  if (list.compressed !== null && /(?:^|[\s,])br(?:$|[\s,;])(?!q=0(?:$|[,\s]))/.test(String(request.headers["accept-encoding"] ?? ""))) return reply.header("content-encoding", "br").send(list.compressed);
  return reply.send(list.text());
}

/**
 * Each problem's counts, kept a while: they are counted over every submission the site has, so the more it is used the
 * longer that takes, and a share of accepted answers half a minute old is as good.
 */
export class KeptStats {
  readonly #read: (orgId: OrgId) => Promise<readonly ProblemStats[]>;
  readonly #keepMs: number;
  readonly #now: () => number;
  readonly #kept = new Map<OrgId, { readonly at: number; readonly value: Promise<{ readonly byId: ReadonlyMap<string, ProblemStats>; readonly key: string }> }>();

  constructor(read: (orgId: OrgId) => Promise<readonly ProblemStats[]>, keepMs: number, now: () => number) {
    this.#read = read;
    this.#keepMs = keepMs;
    this.#now = now;
  }

  of(orgId: OrgId): Promise<{ readonly byId: ReadonlyMap<string, ProblemStats>; readonly key: string }> {
    const now = this.#now();
    const kept = this.#kept.get(orgId);
    if (kept !== undefined && Math.abs(now - kept.at) < this.#keepMs) return kept.value;
    const value = this.#read(orgId).then((stats) => ({
      byId: new Map(stats.map((s) => [s.problemId, s])),
      key: keyOf(stats.map((s) => [s.problemId, s.submissions, s.accepted, s.solvedBy]).sort((a, b) => String(a[0]).localeCompare(String(b[0])))),
    }));
    if (this.#kept.size > 100) this.#kept.clear();
    this.#kept.set(orgId, { at: now, value });
    // A failed read is not kept: the next call reads again.
    value.catch(() => {
      if (this.#kept.get(orgId)?.value === value) this.#kept.delete(orgId);
    });
    return value;
  }
}

/** A short name for anything that can be written as JSON. */
export const keyOf = (value: unknown): string => createHash("sha256").update(JSON.stringify(value)).digest("base64url");
