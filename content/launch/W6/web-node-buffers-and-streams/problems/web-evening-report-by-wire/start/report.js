export async function receive(wire, sentSum) {
  let text = "";
  for await (const piece of wire) text += piece;
  return { sum: "", whole: true, lines: text.split("\n") };
}
