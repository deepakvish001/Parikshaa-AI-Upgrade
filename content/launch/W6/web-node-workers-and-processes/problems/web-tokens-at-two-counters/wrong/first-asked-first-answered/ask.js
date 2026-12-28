const waiting = []; // the functions that take an answer, the oldest first

process.on("message", ({ value }) => waiting.shift()?.(value));

// Runs in each counter's process. question: { want: "token", name } or { want: "list" }.
export function askOffice(question) {
  return new Promise((resolve) => {
    waiting.push(resolve);
    process.send({ question });
  });
}
