// Counts while the register comes in: a line may be cut anywhere, even in the middle of a letter.
export function guestCounter() {
  const decoder = new TextDecoder();
  let unfinished = "";
  let guests = 0;
  let abroad = 0;

  function take(text) {
    const lines = (unfinished + text).split("\n");
    unfinished = lines.pop();
    for (const line of lines.map((one) => one.trim())) {
      if (line === "") continue;
      guests += 1;
      if (!line.endsWith("|India")) abroad += 1;
    }
  }

  return {
    add: (piece) => take(decoder.decode(piece, { stream: true })),
    total() {
      take(`${decoder.decode()}\n`);
      return { guests, abroad };
    },
  };
}
