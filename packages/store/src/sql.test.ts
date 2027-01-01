import { createServer, type Server, type Socket } from "node:net";
import type { AddressInfo } from "node:net";
import { afterEach, describe, expect, it } from "vitest";
import { connect, tlsFor } from "./sql.js";

/**
 * A connection the database ends at the very moment the pool hands it out.
 * Node ends the process for an `error` event nobody hears, so each moment
 * needs a listener. A few lines of Postgres's own protocol stand in for the
 * server: it says that the connection is ready and that it is over in one
 * piece, which a real one does only now and then (the chaos run).
 */

const message = (type: string, body: Buffer): Buffer => {
  const head = Buffer.alloc(5);
  head.write(type, 0, "latin1");
  head.writeInt32BE(body.length + 4, 1);
  return Buffer.concat([head, body]);
};
const SIGNED_IN = message("R", Buffer.alloc(4));
const READY = message("Z", Buffer.from("I"));
const DONE = message("C", Buffer.from("SELECT 0\0"));
const ENDED = message("E", Buffer.from("SFATAL\0VFATAL\0C57P01\0Mterminating connection due to administrator command\0\0"));

let server: Server | null = null;
afterEach(() => new Promise<void>((done) => (server === null ? done() : server.close(() => done()))));

/** `answers`: what each piece sent on a connection gets, in turn; the first is the sign-in. */
async function postgres(answers: readonly Buffer[]): Promise<string> {
  server = createServer((socket: Socket) => {
    let n = 0;
    socket.on("error", () => undefined);
    socket.on("data", () => {
      const answer = answers[n++];
      if (answer === undefined) socket.destroy();
      else socket.write(answer);
    });
  });
  await new Promise<void>((up) => server!.listen(0, "127.0.0.1", up));
  return `postgres://app@127.0.0.1:${(server.address() as AddressInfo).port}/app`;
}

describe("a connection that ends as it is handed out", () => {
  it("fails the transaction that was given a new one, and is told of once", async () => {
    const heard: Error[] = [];
    const db = connect(await postgres([Buffer.concat([SIGNED_IN, READY, ENDED])]), { max: 1, onError: (e) => heard.push(e) });
    await expect(db.transaction(async () => 1)).rejects.toThrow();
    expect(heard.filter((e) => /administrator command/.test(e.message))).toHaveLength(1);
    await db.end();
  });

  it("fails the transaction that waited for one a query had just given back", async () => {
    const heard: Error[] = [];
    const db = connect(await postgres([Buffer.concat([SIGNED_IN, READY]), Buffer.concat([DONE, READY, ENDED])]), { max: 1, onError: (e) => heard.push(e) });
    const [query, transaction] = await Promise.allSettled([db.exec("SELECT"), db.transaction(async () => 1)]);
    expect(query.status).toBe("fulfilled");
    expect(transaction.status).toBe("rejected");
    expect(heard.filter((e) => /administrator command/.test(e.message))).toHaveLength(1);
    await db.end();
  });
});

describe("how a database is reached", () => {
  it("over TLS across the internet, and as its address says when it says", () => {
    for (const url of ["postgresql://app.ref:pw@aws-0-ap-south-1.pooler.supabase.com:6543/postgres", "postgres://u:p@203.0.113.9/db"]) expect(tlsFor(url), url).toEqual({ rejectUnauthorized: false });
    for (const url of ["postgres://u:p@db:5432/x", "postgres://u:p@localhost/x", "postgres://u:p@127.0.0.1/x", "postgres://u:p@10.0.3.4/x", "postgres://u:p@[::1]/x", "postgres://u:p@h.example.com/x?sslmode=disable", "not a url"]) expect(tlsFor(url), url).toBeUndefined();
  });
});
