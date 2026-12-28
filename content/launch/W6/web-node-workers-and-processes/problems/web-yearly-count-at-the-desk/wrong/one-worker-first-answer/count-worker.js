import { parentPort } from "node:worker_threads";
import { countVisits } from "./register.js";

parentPort.on("message", (year) => parentPort.postMessage(countVisits(year)));
