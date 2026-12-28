import { EJSON } from "bson";
import { createServer, type Server, type Socket } from "node:net";
import { Engine } from "./commands.js";
import { type Database, findBy } from "./control.js";
import { loadSeed } from "./seed.js";
import { type Doc, take } from "./values.js";
import { onMessages, reply } from "./wire.js";

export interface StartOptions {
  /** Where to listen; only there. */
  host?: string;
  /** 0 takes any free port. */
  port?: number;
  /** What is in the database at the start: EJSON, or what it reads as. */
  seed?: string | Doc | undefined;
  /** The database the seed goes into, which the address names: `client.db()` is it. */
  db?: string;
  /** How often documents past their time (TTL) are taken away. The real server does it every 60 s. */
  ttlSeconds?: number;
}

export interface MongoLite extends Database {
  readonly port: number;
  readonly engine: Engine;
  close(): Promise<void>;
}

export async function start(options: StartOptions = {}): Promise<MongoLite> {
  const host = options.host ?? "127.0.0.1";
  const sockets = new Set<Socket>();
  let engine!: Engine;
  const server: Server = createServer({ noDelay: true }, (socket) => {
    sockets.add(socket);
    socket.on("close", () => sockets.delete(socket));
    socket.on("error", () => socket.destroy());
    onMessages(
      socket,
      (m) => {
        void engine.run(m.body).then((body) => {
          if (!m.answer || socket.destroyed) return;
          try {
            socket.write(reply(m, body));
          } catch (e) {
            socket.write(reply(m, { ok: 0, code: 10334, codeName: "BSONObjectTooLarge", errmsg: (e as Error).message }));
          }
        });
      },
      () => socket.destroy(),
    );
  });
  await new Promise<void>((done, fail) => {
    server.once("error", fail);
    server.listen(options.port ?? 0, host, () => {
      server.off("error", fail);
      done();
    });
  });
  const { port } = server.address() as { port: number };
  engine = new Engine({ address: `${host.includes(":") ? `[${host}]` : host}:${port}` });
  const close = async (): Promise<void> => {
    clearInterval(timer);
    for (const s of sockets) s.destroy();
    await new Promise((done) => server.close(done));
  };
  const timer = setInterval(() => engine.expire(), (options.ttlSeconds ?? 60) * 1000);
  timer.unref();
  if (options.seed !== undefined) {
    try {
      await loadSeed(engine, options.db ?? "test", options.seed);
    } catch (e) {
      await close();
      throw e;
    }
  }
  const command = async (c: Readonly<Doc>): Promise<Doc> => {
    const { $clusterTime: _c, operationTime: _o, ...out } = await engine.run({ $db: options.db ?? "test", ...(take(EJSON.deserialize(c)) as Doc) });
    return EJSON.serialize(out, { relaxed: true }) as Doc;
  };
  return {
    url: `mongodb://${engine.options.address}/${options.db ?? "test"}`,
    port,
    engine,
    command,
    find: (collection, filter) => findBy(command, collection, filter),
    close,
  };
}
