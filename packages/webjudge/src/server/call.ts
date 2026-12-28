import { request as httpRequest } from "node:http";
import { connect } from "node:net";
import type { Readable } from "node:stream";
import { SERVER_REQUEST_MS, type ServerAnswer, type ServerSent, type ServerSilence } from "@parikshaa/core";

/** The most of an answer that is read. */
export const ANSWER_BYTES = 1024 * 1024;
export type Called = ServerAnswer | ServerSilence;

/** One request to the learner's server, and what came back. It follows no redirect and keeps no connection. */
export function call(host: string, port: number, sent: ServerSent): Promise<Called> {
  return new Promise((resolve) => {
    let done = false;
    const end = (answer: Called) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      resolve(answer);
      request?.destroy();
    };
    const timer = setTimeout(() => end({ failed: "slow", detail: "" }), SERVER_REQUEST_MS);
    let request: ReturnType<typeof httpRequest> | undefined;
    try {
      const body = sent.body === undefined ? undefined : Buffer.from(sent.body, "utf8");
      const headers: Record<string, string> = { host: `localhost:${port}`, accept: "*/*", ...Object.fromEntries(sent.headers) };
      if (body !== undefined && headers["content-length"] === undefined && headers["transfer-encoding"] === undefined) headers["content-length"] = String(body.length);
      request = httpRequest({ host, port, method: sent.method, path: sent.path, headers, agent: false, setDefaultHeaders: false }, (answer) => {
        const chunks: Buffer[] = [];
        let size = 0;
        answer.on("data", (chunk: Buffer) => {
          chunks.push(chunk);
          if ((size += chunk.length) > ANSWER_BYTES) end({ failed: "large", detail: "" });
        });
        answer.on("error", () => end({ failed: "closed", detail: "" }));
        answer.on("end", () => {
          const list: [string, string][] = [];
          for (let i = 0; i + 1 < answer.rawHeaders.length; i += 2) list.push([answer.rawHeaders[i]!.toLowerCase(), answer.rawHeaders[i + 1]!]);
          end(answer.complete ? { status: answer.statusCode ?? 0, headers: list, body: Buffer.concat(chunks).toString("utf8") } : { failed: "closed", detail: "" });
        });
      });
      request.on("error", (error: NodeJS.ErrnoException) => end(["ECONNRESET", "ECONNREFUSED", "EPIPE"].includes(error.code ?? "") ? { failed: "closed", detail: error.code! } : { failed: "bad", detail: error.message }));
      // Written whole, whatever the method: Node leaves a GET's body out unless told how long it is.
      request.end(body);
    } catch (error) {
      end({ failed: "bad", detail: (error as Error).message });
    }
  });
}

/**
 * Each line of a stream, by its newline alone: `readline` also breaks at U+2028, which JSON leaves as it is and a learner's
 * answer may hold.
 */
export function eachLine(stream: Readable, take: (line: string) => void): void {
  let parts: Buffer[] = [];
  stream.on("data", (chunk: Buffer) => {
    let from = 0;
    for (let at = chunk.indexOf(10); at >= 0; at = chunk.indexOf(10, from)) {
      parts.push(chunk.subarray(from, at));
      take(Buffer.concat(parts).toString("utf8"));
      parts = [];
      from = at + 1;
    }
    parts.push(chunk.subarray(from));
  });
}

/** The address a port of this machine answers on, now: a server may listen on either of the two that are `localhost`. */
export async function listening(port: number): Promise<string | null> {
  const tries = (host: string) =>
    new Promise<boolean>((resolve) => {
      const socket = connect({ host, port });
      const end = (ok: boolean) => (socket.destroy(), resolve(ok));
      socket.setTimeout(1_000, () => end(false));
      socket.once("connect", () => end(true)).once("error", () => end(false));
    });
  for (const host of ["127.0.0.1", "::1"]) if (await tries(host)) return host;
  return null;
}
