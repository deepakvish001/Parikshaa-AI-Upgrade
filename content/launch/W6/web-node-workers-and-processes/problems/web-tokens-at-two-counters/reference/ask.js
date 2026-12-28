const waiting = new Map(); // a question's id -> the function that takes its answer
let lastId = 0;

process.on("message", ({ id, value }) => {
  waiting.get(id)?.(value);
  waiting.delete(id);
});

// Runs in each counter's process. question: { want: "token", name } or { want: "list" }.
export function askOffice(question) {
  return new Promise((resolve) => {
    lastId += 1;
    waiting.set(lastId, resolve);
    process.send({ id: lastId, question });
  });
}
