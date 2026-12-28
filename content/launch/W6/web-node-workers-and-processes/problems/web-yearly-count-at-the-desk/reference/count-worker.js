import { parentPort, workerData } from "node:worker_threads";
import { countVisits } from "./register.js";

parentPort.postMessage(countVisits(workerData));
