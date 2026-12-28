const remarkForm = document.querySelector("#remark");
const marksForm = document.querySelector("#marks");
const list = document.querySelector("#list");

const day = (date) => new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "UTC" });

async function call(path, method = "GET", body) {
  const response = await fetch(`/api${path}`, {
    method,
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  return response.json();
}

function piece(tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

function tell(form, answer, good) {
  const message = form.querySelector(".message");
  message.className = answer.error ? "message bad" : "message good";
  message.textContent = answer.error ?? good;
}

async function showRemarks() {
  const remarks = await call("/remarks");
  list.replaceChildren(...remarks.map((remark) => {
    const item = document.createElement("li");
    item.append(
      piece("span", "when", `${day(remark.date)} · Roll ${remark.roll}`),
      piece("span", "text", remark.text),
    );
    if (remark.call) item.append(piece("strong", "call", "Call the parents"));
    return item;
  }));
}

async function fillStudents() {
  for (const { roll, name, marks } of await call("/students")) {
    remarkForm.elements.roll.add(new Option(`${roll} ${name}`, roll));
    marksForm.elements.roll.add(new Option(`${roll} ${name}${marks === null ? "" : `, now ${marks}`}`, roll));
  }
}

remarkForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const { roll, text, call: tick } = remarkForm.elements;
  const answer = await call(`/remarks/${roll.value}?${new URLSearchParams({ text: text.value, call: tick.checked })}`, "POST");
  tell(remarkForm, answer, `Saved for roll ${answer.roll}`);
  await showRemarks();
});

marksForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const { roll, marks } = marksForm.elements;
  const answer = await call(`/marks/${roll.value}`, "PUT", { marks: marks.valueAsNumber });
  tell(marksForm, answer, `Saved: ${answer.name}, ${answer.marks} of 25`);
});

await Promise.all([fillStudents(), showRemarks()]);
