const form = document.querySelector("#ask");
const message = document.querySelector("#message");
const cards = document.querySelector("#demos");
const day = (date) => new Date(date).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
const places = (left) => (left === 1 ? "1 place left" : `${left} places left`);

function element(tag, text, id) {
  const made = document.createElement(tag);
  made.textContent = text;
  if (id) made.id = id;
  return made;
}

function drawDemo(demo) {
  const card = document.createElement("label");
  const radio = document.createElement("input");
  radio.type = "radio";
  radio.name = "demo";
  radio.value = demo.id;
  radio.required = true;
  radio.disabled = demo.left === 0;
  radio.setAttribute("aria-labelledby", `${demo.id}-name`);
  radio.setAttribute("aria-describedby", `${demo.id}-left`);
  card.append(
    radio,
    element("strong", `${demo.subject}, ${demo.for}`, `${demo.id}-name`),
    element("span", `${day(demo.day)}, ${demo.hour}`),
    element("em", demo.left === 0 ? "Full" : places(demo.left), `${demo.id}-left`),
  );
  return card;
}

async function showDemos() {
  const response = await fetch("/api/demos");
  const demos = await response.json();
  cards.replaceChildren(...demos.map(drawDemo));
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const { demo, student, phone } = form.elements;
  const response = await fetch(`/api/demos/${demo.value}/requests`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ student: student.value, phone: phone.value }),
  });
  const answer = await response.json();
  message.className = response.ok ? "good" : "bad";
  if (!response.ok) {
    message.textContent = answer.error;
    return;
  }
  message.textContent = `${answer.student} has a place: ${answer.subject}, ${day(answer.day)}, ${answer.hour}. Questions? Call ${answer.call}.`;
  form.reset();
  await showDemos();
});

await showDemos();
