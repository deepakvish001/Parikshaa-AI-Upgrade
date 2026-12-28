import { parentPort } from "node:worker_threads";
import { countLines } from "./reader.js";

// Sent the dots of a page, it sends back the number of lines.
// On a torn page countLines throws. Nobody catches that here, so it is this worker's end.
parentPort.on("message", (dots) => parentPort.postMessage(countLines(dots)));
