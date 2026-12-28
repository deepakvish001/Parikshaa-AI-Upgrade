const $ = (id) => document.getElementById(id);

async function ask(path, body) {
  const options = body && { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) };
  const answer = await fetch(path, options);
  const data = await answer.json();
  if (!answer.ok) throw new Error(data.error);
  return data;
}

function make(tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}

const longDate = (date) => new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

async function showPrices() {
  try {
    const { date, cylinders, old } = await ask("/api/prices");
    $("prices").replaceChildren(
      ...cylinders.map(({ size, rupees }) => {
        const row = make("div", "");
        row.append(make("dt", size), make("dd", `₹${rupees.toLocaleString("en-IN")}`));
        return row;
      }),
    );
    $("note").textContent = old ? `Old prices, of ${longDate(date)}. The company is not answering.` : `As of ${longDate(date)}`;
  } catch (err) {
    $("prices").replaceChildren();
    $("note").textContent = err.message;
  }
  $("note").classList.remove("wheel");
}

async function showBookings() {
  const bookings = await ask("/api/bookings");
  $("bookings").replaceChildren(
    ...bookings.map(({ no, consumer, size }) => {
      const row = make("tr", "");
      row.append(make("td", no), make("td", consumer), make("td", size));
      return row;
    }),
  );
}

$("book").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  try {
    const { no } = await ask("/api/bookings", Object.fromEntries(new FormData(form)));
    $("says").textContent = `Booked, number ${no}`;
    form.reset();
    await showBookings();
  } catch (err) {
    $("says").textContent = err.message;
  }
});

showPrices();
showBookings();
