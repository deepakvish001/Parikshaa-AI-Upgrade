const $ = (id) => document.getElementById(id);

async function ask(path, options) {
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

const nameOf = (month) => new Date(`${month}-01`).toLocaleDateString("en-IN", { month: "long", year: "numeric", timeZone: "UTC" });

async function showTwice(month) {
  const guests = await ask(`/api/registers/${month}/twice`);
  $("twice-title").textContent = `Seen more than once in ${nameOf(month)}`;
  $("none").hidden = guests.length > 0;
  $("guests").replaceChildren(
    ...guests.map(({ name, lines }) => {
      const row = make("tr", "");
      row.append(make("td", name), make("td", lines.join(", ")));
      return row;
    }),
  );
  $("twice").hidden = false;
}

async function showMonths() {
  const months = await ask("/api/registers");
  $("months").replaceChildren(
    ...months.map((month) => {
      const open = make("a", nameOf(month));
      open.href = `/api/registers/${month}`;
      const button = make("button", "Seen twice");
      button.setAttribute("aria-label", `Seen twice in ${nameOf(month)}`);
      button.addEventListener("click", () => showTwice(month));
      const li = make("li", "");
      li.append(open, button);
      return li;
    }),
  );
}

$("hand-in").addEventListener("submit", async (event) => {
  event.preventDefault();
  const { month, file } = event.currentTarget.elements;
  $("says").textContent = "Sending…";
  try {
    const options = { method: "POST", headers: { "content-type": "text/plain; charset=utf-8" }, body: file.files[0] };
    const { guests, abroad } = await ask(`/api/registers/${month.value}`, options);
    $("says").textContent = `${nameOf(month.value)}: ${guests} guests, ${abroad} from abroad`;
    await showMonths();
  } catch (err) {
    $("says").textContent = err.message;
  }
});

showMonths();
