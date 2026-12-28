const questions = [
  { text: "Which river flows past Patna?", options: ["Ganga", "Narmada", "Kaveri", "Tapi"] },
  { text: "How many players of one side are on the field in kabaddi?", options: ["5", "7", "9", "11"] },
  { text: "Which of these is a rabi crop?", options: ["Rice", "Wheat", "Jute", "Maize"] },
];
const answers = questions.map(() => null);
const marked = questions.map(() => false);
let at = 0;

const el = (id) => document.getElementById(id);
const radios = [...document.querySelectorAll("#options input")];

function draw() {
  el("number").textContent = String(at + 1);
  el("total").textContent = String(questions.length);
  el("question").textContent = questions[at].text;
  radios.forEach((radio, i) => {
    radio.nextSibling.textContent = ` ${questions[at].options[i]}`;
    radio.checked = answers[at] === i;
  });
  el("review").setAttribute("aria-pressed", String(marked[at]));
  el("previous").disabled = at === 0;
  el("next").disabled = at === questions.length - 1;
}

el("options").addEventListener("change", (event) => {
  answers[at] = Number(event.target.value);
});
el("review").addEventListener("click", () => {
  marked[at] = !marked[at];
  draw();
});
el("previous").addEventListener("click", () => {
  at -= 1;
  draw();
});
el("next").addEventListener("click", () => {
  at += 1;
  draw();
});
el("finish").addEventListener("click", () => {
  for (const part of [...radios, ...document.querySelectorAll(".actions button")]) part.disabled = true;
  const done = answers.filter((a) => a !== null).length;
  el("said").textContent = `Paper finished. You answered ${done} of ${questions.length}.`;
});
el("time").addEventListener("click", () => {
  const evening = document.documentElement.toggleAttribute("data-evening");
  el("time").textContent = evening ? "Day colours" : "Evening colours";
});
