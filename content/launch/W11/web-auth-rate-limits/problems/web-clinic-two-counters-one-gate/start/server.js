import express from "express";
import { createApp } from "./app.js";
import { mountBench } from "./bench.js";

// Two servers in one process. Each loads a gate.js of its own, so a variable in gate.js is not shared between them.
const one = createApp((await import("./gate.js?server=one")).gate);
const two = createApp((await import("./gate.js?server=two")).gate);

const front = express();
mountBench(front);
// In real life the proxy picks a server. Here the header x-bench-server does.
front.use((req, res, next) => (req.get("x-bench-server") === "two" ? two : one)(req, res, next));

front.listen(process.env.PORT, () => console.log("Both servers are up"));
