const board = document.querySelector("#board");
const row = document.querySelector("#row");
const newForm = document.querySelector("#new");
const message = document.querySelector("#message");

async function post(path, form) {
  const response = await fetch(`/api/functions${path}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(Object.fromEntries(new FormData(form))),
  });
  const answer = await response.json();
  message.className = response.ok ? "good" : "bad";
  message.textContent = response.ok ? `${answer.name}: ${answer.plates} plates` : answer.error;
  if (response.ok) {
    form.reset();
    await showBoard();
  }
}

function draw(one) {
  const item = row.content.cloneNode(true).querySelector("li");
  const form = item.querySelector("form");
  item.querySelector("strong").textContent = one.plates;
  item.querySelector("h3").textContent = one.name;
  item.querySelector(".who p").textContent = one.hall;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    post(`/${one.id}/more`, form);
  });
  return item;
}

async function showBoard() {
  const response = await fetch("/api/functions");
  board.replaceChildren(...(await response.json()).map(draw));
}

newForm.addEventListener("submit", (event) => {
  event.preventDefault();
  post("", newForm);
});

await showBoard();
