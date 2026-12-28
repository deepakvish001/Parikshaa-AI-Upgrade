const $ = (id) => document.getElementById(id);

function make(tag, text, className = "") {
  const element = document.createElement(tag);
  element.textContent = text;
  element.className = className;
  return element;
}

async function showBookings() {
  const bookings = await (await fetch("/api/bookings")).json();
  $("bookings").replaceChildren(
    ...bookings.map(({ from, until, guest, room, price }) => {
      const line = document.createElement("tr");
      line.append(...[guest, from, until, room].map((text) => make("td", text)));
      line.append(make("td", `₹${price.toLocaleString("en-IN")}`, "sum"));
      return line;
    }),
  );
}

function readRows(text) {
  const lines = text.split("\n").filter((line) => line.trim() !== "");
  return lines.map((line) => {
    const [guest, room, from, nights] = line.split(",").map((part) => part.trim());
    return { guest, room, from, nights: Number(nights) };
  });
}

function showResult({ added, refused }) {
  const list = document.createElement("ul");
  list.append(...refused.map(({ row, why }) => make("li", `Line ${row}: ${why}`)));
  $("result").replaceChildren(make("p", `${added} in the book, ${refused.length} refused.`), list);
}

$("list").addEventListener("submit", async (event) => {
  event.preventDefault();
  const fields = new FormData(event.target);
  $("result").replaceChildren(make("p", "Please wait", "wheel"));
  try {
    const res = await fetch("/api/lists", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ agent: fields.get("agent"), rows: readRows(fields.get("rows")) }),
    });
    const data = await res.json();
    if (res.ok) showResult(data);
    else $("result").replaceChildren(make("p", data.error));
    await showBookings();
  } catch {
    $("result").replaceChildren(make("p", "The site does not answer."));
  }
});

await showBookings();
