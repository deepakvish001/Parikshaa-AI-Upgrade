import type { ServerSent } from "@parikshaa/core";
import { call, eachLine, listening } from "./call.js";

/**
 * The caller: a process of its own uid beside the learner's server, in the same network and nowhere else. Its orders come
 * one a line on standard input, and each answer goes back as a line. It is told what to send and never what is wanted of the answer.
 */
type Order = { readonly id: number; readonly port: number } & ({ readonly host: string; readonly requests: readonly ServerSent[] } | { readonly requests?: undefined });

eachLine(process.stdin, (line) => {
  const order = JSON.parse(line) as Order;
  const done = order.requests === undefined ? listening(order.port) : Promise.all(order.requests.map((r) => call(order.host, order.port, r)));
  void done.then((said) => process.stdout.write(`${JSON.stringify({ id: order.id, said })}\n`));
});
process.stdin.on("end", () => process.exit(0));
process.stdout.write(`${JSON.stringify({ id: 0, said: "ready" })}\n`);
