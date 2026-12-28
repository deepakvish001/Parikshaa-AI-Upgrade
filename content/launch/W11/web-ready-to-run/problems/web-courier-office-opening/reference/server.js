import express from "express";
import { radio } from "./radio.js";
import { openStore } from "./store.js";

function log(level, message, fields) {
  console.log(JSON.stringify({ level, time: new Date().toISOString(), message, ...fields }));
}

const settings = readSettings(process.env);
const store = openStore(settings.storeUrl);
// Not awaited: the server answers from its first moment, and /ready says how the store is.
store.connect();

const app = express();

app.use((req, res, next) => {
  const { method, path } = req;
  res.on("finish", () => log("info", "request", { method, path, status: res.statusCode }));
  // A browser keeps its line open after the answer. While we stop, that line is let go.
  res.on("close", () => stopping && server.closeIdleConnections());
  next();
});

app.get("/ready", async (req, res) => {
  try {
    await store.ping();
    res.json({ ready: true });
  } catch {
    res.status(503).json({ ready: false });
  }
});

app.get("/parcels", async (req, res) => {
  try {
    res.json(await store.find(req.query.phone));
  } catch {
    res.status(503).json({ error: "Try again in a moment" });
  }
});

app.post("/vans/:van/call", (req, res) => {
  radio.call(req.params.van);
  res.status(202).json({ called: req.params.van });
});

app.use((req, res) => {
  res.status(404).json({ error: "No such address" });
});

const server = app.listen(settings.port, () => log("info", "listening", { port: settings.port }));

// The one way out: the door, the callers inside, the store, the end.
let stopping = false;
async function stop() {
  if (stopping) return;
  stopping = true;
  setTimeout(() => process.exit(1), settings.stopLimitMs);
  await new Promise((resolve) => server.close(resolve));
  await store.close();
  process.exit();
}

process.on("SIGTERM", stop);

// A promise that fails with nobody waiting for it comes here too.
process.on("uncaughtException", (error) => {
  log("fatal", "uncaught", { error: error.message });
  process.exitCode = 1;
  stop();
});

// Gives the settings, or names every wrong one and ends the program. Nothing has been opened yet.
function readSettings(env) {
  const names = [];
  function read(name, isRight, byDefault = "") {
    const text = env[name]?.trim() || byDefault;
    if (!isRight(text)) names.push(name);
    return text;
  }
  const whole = (least, most) => (text) => /^\d+$/.test(text) && Number(text) >= least && Number(text) <= most;

  const settings = {
    port: Number(read("PORT", whole(1, 65535))),
    storeUrl: read("STORE_URL", (text) => text.startsWith("store://")),
    stopLimitMs: Number(read("STOP_LIMIT_MS", whole(100, 10000), "2000")),
  };
  if (names.length > 0) {
    log("fatal", "wrong settings", { names });
    process.exit(1);
  }
  return settings;
}
