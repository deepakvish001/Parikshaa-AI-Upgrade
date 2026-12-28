const $ = (selector) => document.querySelector(selector);
let batches = [];
let chosen = null;
let loading = false;

async function ask(path, method = "GET", body) {
  const response = await fetch(path, {
    method,
    headers: body && { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  const answer = await response.json();
  if (!response.ok) throw new Error(answer.error);
  return answer;
}

function drawStudent({ roll, name }) {
  const row = document.createElement("li");
  const number = document.createElement("span");
  const who = document.createElement("strong");
  const select = document.createElement("select");
  const button = document.createElement("button");
  number.textContent = roll;
  who.textContent = name;
  select.ariaLabel = `New batch for ${name}`;
  select.append(...batches.filter((batch) => batch !== chosen).map(({ id, title }) => new Option(title, id)));
  button.textContent = "Move";
  button.ariaLabel = `Move ${name}`;
  button.addEventListener("click", () => move(roll, name, select.value));
  row.append(number, who, select, button);
  return row;
}

function markChosen() {
  for (const button of $("#batches").children) button.ariaPressed = String(button.value === chosen.id);
  $("#title").textContent = chosen.title;
  $("#time").textContent = chosen.time;
}

async function showStudents() {
  const students = await ask(`/api/batches/${chosen.id}/students`);
  $("#students").replaceChildren(...students.map(drawStudent));
}

async function choose(batch) {
  if (loading) return;
  loading = true;
  chosen = batch;
  markChosen();
  $("#message").textContent = "";
  await showStudents();
  loading = false;
}

async function move(roll, name, id) {
  try {
    await ask(`/api/students/${roll}/batch`, "PUT", { batch: id });
    $("#message").textContent = `Saved: ${name}, ${batches.find((batch) => batch.id === id).title}`;
    await showStudents();
  } catch (error) {
    $("#message").textContent = error.message;
  }
}

batches = await ask("/api/batches");
$("#batches").append(...batches.map((batch) => {
  const button = document.createElement("button");
  button.value = batch.id;
  button.textContent = batch.title;
  button.ariaPressed = "false";
  button.addEventListener("click", () => choose(batch));
  return button;
}));
