const title = document.querySelector("#title");
const box = document.querySelector("#box");
const message = document.querySelector("#message");
const actions = document.querySelector("#actions");
const undo = document.querySelector("#undo");
const close = document.querySelector("#close");
const recipes = document.querySelector("#recipes");

/** The rows in their first order: the order an undo goes back to. */
const order = [...recipes.children];
/** Deleted rows that have a message; the first one is on show. */
const queue = [];
let timer;

/** Gives the message on show its full time. */
function runTime() {
  clearTimeout(timer);
  if (queue.length === 0) return;
  timer = setTimeout(next, SHOW_MS);
}

function show() {
  const row = queue[0];
  message.textContent = row ? `${row.querySelector(".name").textContent} deleted` : "";
  actions.hidden = !row;
  runTime();
}

function next() {
  queue.shift();
  show();
}

function putBack(row) {
  const after = order.slice(order.indexOf(row) + 1).find((other) => other.isConnected);
  recipes.insertBefore(row, after ?? null);
}

recipes.addEventListener("click", (event) => {
  const row = event.target.closest(".delete")?.closest("li");
  if (!row) return;
  row.remove();
  title.focus();
  queue.push(row);
  if (queue.length === 1) show();
});

undo.addEventListener("click", () => {
  const row = queue[0];
  putBack(row);
  // The focus leaves the box before its buttons are hidden.
  row.querySelector(".delete").focus();
  next();
});

close.addEventListener("click", () => {
  title.focus();
  next();
});

box.addEventListener("pointerenter", () => {
  clearTimeout(timer);
});
box.addEventListener("pointerleave", () => {
  runTime();
});
box.addEventListener("focusin", () => clearTimeout(timer));
box.addEventListener("focusout", (event) => {
  if (!box.contains(event.relatedTarget)) runTime();
});
