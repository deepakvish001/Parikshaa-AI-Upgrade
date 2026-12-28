const $ = (id) => document.getElementById(id);

async function ask(path, body) {
  const options = body && { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) };
  const answer = await fetch(path, options);
  const data = answer.status === 204 ? null : await answer.json();
  if (!answer.ok) throw new Error(data.error);
  return data;
}

function make(tag, text, className = "") {
  const element = document.createElement(tag);
  element.textContent = text;
  element.className = className;
  return element;
}

function card(token) {
  const [word, step] = token.state === "ready" ? ["Collected", "collected"] : ["Ready", "ready"];
  const button = make("button", word);
  button.setAttribute("aria-label", `${word}: token ${token.no}`);
  button.addEventListener("click", () => act(() => ask(`/api/tokens/${token.no}/${step}`, {})));
  const li = make("li", "");
  li.append(make("strong", token.no), make("span", `${token.name} · ${token.plates} ${token.plates === 1 ? "plate" : "plates"}`), button);
  return li;
}

async function draw() {
  const [tokens, activity] = await Promise.all([ask("/api/tokens"), ask("/api/activity")]);
  for (const state of ["ready", "cooking"]) {
    const cards = tokens.filter((token) => token.state === state).map(card);
    $(state).replaceChildren(...cards);
    $(`none-${state}`).hidden = cards.length > 0;
  }
  $("activity").replaceChildren(
    ...activity.map((line) => {
      const li = make("li", "");
      li.append(make("time", line.at), make("span", line.text));
      return li;
    }),
  );
}

async function act(work) {
  try {
    $("says").textContent = "";
    await work();
    await draw();
  } catch (err) {
    $("says").textContent = err.message;
  }
}

$("give").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const { name, phone, plates } = form.elements;
  act(async () => {
    const token = await ask("/api/tokens", { name: name.value, phone: phone.value, plates: plates.valueAsNumber });
    form.reset();
    $("says").textContent = `Token ${token.no} for ${token.name}`;
  });
});

act(draw);
setInterval(() => draw().catch(() => {}), 5000);
