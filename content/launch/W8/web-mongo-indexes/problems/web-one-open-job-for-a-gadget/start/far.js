import { connect, createServer } from "node:net";

/** The database stands in another building: each answer is 15 ms on the way. Gives the address to use. */
export async function far(url) {
  const { hostname, port, pathname } = new URL(url);
  const door = createServer((near) => {
    const there = connect(Number(port), hostname);
    near.pipe(there);
    there.on("data", (piece) => setTimeout(() => near.write(piece), 15));
    for (const [one, other] of [[near, there], [there, near]]) one.on("error", () => other.destroy()).on("close", () => other.destroy());
  });
  await new Promise((ready) => door.listen(0, "127.0.0.1", ready));
  return `mongodb://127.0.0.1:${door.address().port}${pathname}?directConnection=true`;
}
