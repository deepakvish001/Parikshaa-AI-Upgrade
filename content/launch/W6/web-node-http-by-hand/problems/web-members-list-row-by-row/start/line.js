// Counts the rows on their way from the register to the caller, for GET /stats.
export const count = { rows: 0, mostWaiting: 0 };
let gone = 0;

export function startCounting() {
  count.rows = 0;
  count.mostWaiting = 0;
  gone = 0;
}

export function rowRead() {
  count.rows += 1;
  count.mostWaiting = Math.max(count.mostWaiting, count.rows - gone);
}

// The line to the villages is thin: it takes one piece, then the next.
export function thinLine(socket) {
  const take = socket._write;
  socket._writev = null;
  socket._write = (piece, encoding, done) => {
    setImmediate(() => {
      // Every row is one object, so each } that leaves is a row that has gone.
      gone += piece.toString("latin1").split("}").length - 1;
      take.call(socket, piece, encoding, done);
    });
  };
}
