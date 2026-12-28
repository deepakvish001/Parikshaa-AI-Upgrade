const form = document.querySelector("#admission");
const sections = document.querySelectorAll("#admission section");
const marks = document.querySelectorAll("#steps li");
const guardianRow = document.querySelector("#guardian-row");
const back = document.querySelector("#back");
const next = document.querySelector("#next");
const send = document.querySelector("#send");
const sent = document.querySelector("#sent");

const LAST = 2;
const FIELDS = [["name", "age", "guardian"], ["room", "town"], []];
let step = 0;

const fieldOf = (id) => document.querySelector(`#${id}`);
const valueOf = (id) => fieldOf(id).value.trim();
const needsGuardian = () => [15, 16, 17].includes(Number(valueOf("age")));

// The message for one field, or "" when it is right.
function problemWith(id) {
  const value = valueOf(id);
  if (id === "name") return value === "" ? "Write your name" : "";
  if (id === "age") {
    const age = Number(value);
    return Number.isInteger(age) && age >= 15 && age <= 60 ? "" : "Age must be a whole number from 15 to 60";
  }
  if (id === "guardian") return !needsGuardian() || /^[0-9]{10}$/.test(value) ? "" : "Write 10 digits";
  if (id === "room") return value === "" ? "Choose a room" : "";
  return value === "" ? "Write your town or village" : "";
}

function check(id) {
  const problem = problemWith(id);
  document.querySelector(`#${id}-error`).textContent = problem;
  if (problem === "") fieldOf(id).removeAttribute("aria-invalid");
  else fieldOf(id).setAttribute("aria-invalid", "true");
  return problem === "";
}

function fill(list, lines) {
  const items = lines.map((text) => {
    const item = document.createElement("li");
    item.textContent = text;
    return item;
  });
  document.querySelector(list).replaceChildren(...items);
}

function drawSummary() {
  const you = [`Name: ${valueOf("name")}`, `Age: ${valueOf("age")}`];
  if (valueOf("guardian") !== "") you.push(`Guardian's phone: ${valueOf("guardian")}`);
  fill("#sum-you", you);
  fill("#sum-room", [`Room: ${valueOf("room")}`, `From: ${valueOf("town")}`]);
}

// The one place that decides what is seen.
function goTo(number) {
  step = number;
  sections.forEach((section, index) => (section.hidden = index !== step));
  marks.forEach((mark, index) => {
    if (index === step) mark.setAttribute("aria-current", "step");
    else mark.removeAttribute("aria-current");
  });
  back.hidden = step === 0;
  next.hidden = step === LAST;
  send.hidden = step !== LAST;
  if (step === LAST) drawSummary();
  sections[step].querySelector("h2").focus();
}

function goNext() {
  const wrong = FIELDS[step].filter((id) => !check(id));
  if (wrong.length > 0) fieldOf(wrong[0]).focus();
  else goTo(step + 1);
}

// The messages are ours. Without this line the browser stops the form because of fields nobody can see.
form.noValidate = true;

fieldOf("age").addEventListener("input", () => (guardianRow.hidden = !needsGuardian()));
next.addEventListener("click", goNext);
back.addEventListener("click", () => goTo(step - 1));
document.querySelector("#change-you").addEventListener("click", () => goTo(0));
document.querySelector("#change-room").addEventListener("click", () => goTo(1));

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (step < LAST) {
    goNext();
    return;
  }
  form.hidden = true;
  sent.hidden = false;
  sent.textContent = `Form sent for ${valueOf("name")}`;
  sent.focus();
});
