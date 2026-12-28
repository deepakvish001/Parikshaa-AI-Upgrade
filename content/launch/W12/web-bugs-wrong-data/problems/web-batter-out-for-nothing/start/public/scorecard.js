const $ = (selector) => document.querySelector(selector);
let batters = [];

async function ask(path, options) {
  const response = await fetch(path, options);
  const answer = await response.json();
  if (!response.ok) throw new Error(answer.error);
  return answer;
}

function cell(text, className = "") {
  const td = document.createElement("td");
  td.textContent = text;
  td.className = className;
  return td;
}

async function showCard() {
  const card = await ask("/api/scorecard");
  batters = card.batters;
  $("#match").textContent = card.match;
  $("#total").textContent = card.total;
  $("#card").replaceChildren(...batters.map((batter) => {
    const row = document.createElement("tr");
    const waiting = batter.score === "Yet to bat";
    row.append(cell(batter.id), cell(batter.name), cell(batter.remark), cell(batter.score, waiting ? "waiting" : ""));
    return row;
  }));
}

function fillForm() {
  const batter = batters.find(({ id }) => id === Number($("#batter").value));
  $("#runs").value = "";
  $("#remark").value = batter.remark;
}

$("#batter").addEventListener("change", fillForm);

$("#change").addEventListener("submit", async (event) => {
  event.preventDefault();
  const changes = { remark: $("#remark").value };
  if ($("#runs").value !== "") changes.runs = Number($("#runs").value);
  try {
    const saved = await ask(`/api/players/${$("#batter").value}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(changes),
    });
    $("#message").textContent = `Saved. ${saved.name}: ${saved.score}`;
    await showCard();
    fillForm();
  } catch (error) {
    $("#message").textContent = error.message;
  }
});

$("#show").addEventListener("click", async () => {
  const best = await ask("/api/top");
  $("#top").replaceChildren(...best.map(({ name, runs }) => {
    const item = document.createElement("li");
    item.textContent = `${name}, ${runs}`;
    return item;
  }));
});

await showCard();
$("#batter").replaceChildren(...batters.map(({ id, name }) => new Option(`${name} (${id})`, id)));
fillForm();
