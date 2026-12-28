const message = document.querySelector("#message");

async function send(method, path, body) {
  const res = await fetch(path, {
    method,
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  if (res.ok) return location.reload();
  message.textContent = (await res.json()).error;
}

function onSubmit(selector, path) {
  document.querySelector(selector)?.addEventListener("submit", (event) => {
    event.preventDefault();
    send("POST", path, Object.fromEntries(new FormData(event.target)));
  });
}
onSubmit("#signin", "/api/signin");
onSubmit("#write", "/api/notes");
document.querySelector("#signout")?.addEventListener("click", () => send("POST", "/api/signout", {}));

const towns = document.querySelectorAll("nav button");
for (const button of towns) {
  button.addEventListener("click", () => {
    for (const other of towns) other.setAttribute("aria-pressed", String(other === button));
    for (const note of document.querySelectorAll(".note")) {
      note.hidden = button.dataset.town !== "" && note.querySelector(".town").textContent !== button.dataset.town;
    }
  });
}

function changeForm(note) {
  const form = document.createElement("form");
  const title = document.createElement("input");
  const text = document.createElement("textarea");
  const save = document.createElement("button");
  title.value = note.querySelector("h2").textContent;
  title.setAttribute("aria-label", "Title");
  text.value = note.querySelector(".text").textContent;
  text.setAttribute("aria-label", "Note");
  text.rows = 4;
  save.textContent = "Save";
  form.append(title, text, save);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    send("PATCH", `/api/notes/${note.dataset.id}`, { title: title.value, text: text.value });
  });
  return form;
}

for (const note of document.querySelectorAll(".note")) {
  note.querySelector(".change")?.addEventListener("click", () => {
    note.replaceChildren(changeForm(note));
    note.querySelector("input").focus();
  });
  note.querySelector(".remove")?.addEventListener("click", () => send("DELETE", `/api/notes/${note.dataset.id}`));
}
