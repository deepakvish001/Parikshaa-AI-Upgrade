const $ = (id) => document.getElementById(id);
const day = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "UTC" });

async function send(method, path, body) {
  const answer = await fetch(path, {
    method,
    headers: body && { "content-type": "application/json" },
    body: body && JSON.stringify(body),
  });
  const data = await answer.json();
  if (!answer.ok) throw new Error(data.error);
  return data;
}

function make(tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}

function row({ no, name, street, booked }) {
  const li = make("li", "");
  const who = make("p", "");
  who.append(make("strong", name), make("span", `${no} · ${street}`));
  const button = make("button", "Delivered");
  button.type = "button";
  button.className = "quiet";
  button.addEventListener("click", () => act(async () => {
    await send("POST", `/api/bookings/${no}/delivered`);
    return `${name} has the cylinder`;
  }));
  li.append(who, make("time", `since ${day(booked)}`), button);
  return li;
}

async function show() {
  const [waiting, { full }] = await Promise.all([send("GET", "/api/bookings"), send("GET", "/api/godown")]);
  $("waiting").replaceChildren(...waiting.map(row));
  $("how-many").textContent = waiting.length;
  $("full").textContent = full;
}

async function showConsumer(no) {
  $("consumer").hidden = true;
  const consumer = await send("GET", `/api/consumers/${encodeURIComponent(no)}`);
  $("name").textContent = consumer.name;
  $("about").textContent = `${consumer.street}. Last cylinder ${day(consumer.last)}. ${consumer.booked ? `Booked on ${day(consumer.booked)}.` : "Nothing booked."}`;
  $("book").value = consumer.no;
  $("consumer").hidden = false;
}

// Does the work, says how it went, and shows the lists as they are now.
async function act(work) {
  try {
    const done = await work();
    await show();
    $("says").textContent = done;
  } catch (err) {
    $("says").textContent = err.message;
  }
}

$("find").addEventListener("submit", (event) => {
  event.preventDefault();
  act(async () => {
    await showConsumer($("no").value.trim());
    return "";
  });
});

$("book").addEventListener("click", () => act(async () => {
  const { no } = await send("POST", "/api/bookings", { no: $("book").value });
  await showConsumer(no);
  return "Booked";
}));

$("count").addEventListener("submit", (event) => {
  event.preventDefault();
  act(async () => {
    await send("PUT", "/api/godown", { full: $("new-count").valueAsNumber });
    $("count").reset();
    return "Count saved";
  });
});

act(async () => "");
