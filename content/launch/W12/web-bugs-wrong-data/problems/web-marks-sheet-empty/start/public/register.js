const $ = (id) => document.getElementById(id);

async function getJson(address) {
  const response = await fetch(address);
  return response.json();
}

function fillSelect(select, options) {
  select.replaceChildren(...options.map(({ id, text }) => new Option(text, id)));
}

function fillRows(body, rows) {
  body.replaceChildren(...rows.map((cells) => {
    const row = document.createElement("tr");
    for (const cell of cells) row.insertCell().textContent = cell;
    return row;
  }));
}

async function showStudent() {
  const { marks } = await getJson(`/api/students/${$("student").value}`);
  fillRows($("sheet"), marks.map((m) => [m.test, m.date, `${m.marks} / ${m.outOf}`]));
  $("empty").hidden = marks.length > 0;
}

async function showTest() {
  const { outOf, marks } = await getJson(`/api/tests/${$("test").value}`);
  fillRows($("list"), marks.map((m) => [m.roll, m.name, `${m.marks} / ${outOf}`]));
  $("marks").max = outOf;
}

$("student").addEventListener("change", showStudent);
$("test").addEventListener("change", showTest);

$("add").addEventListener("submit", async (event) => {
  event.preventDefault();
  const response = await fetch(`/api/tests/${$("test").value}/marks`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ student: $("who").value, marks: $("marks").valueAsNumber }),
  });
  const answer = await response.json();
  $("message").textContent = response.ok ? `Saved: ${answer.name}, ${answer.marks}.` : answer.error;
  await Promise.all([showStudent(), showTest()]);
});

const [students, tests] = await Promise.all([getJson("/api/students"), getJson("/api/tests")]);
const names = students.map(({ id, roll, name }) => ({ id, text: `${roll}. ${name}` }));
fillSelect($("student"), names);
fillSelect($("who"), names);
fillSelect($("test"), tests.map(({ id, title }) => ({ id, text: title })));
await Promise.all([showStudent(), showTest()]);
