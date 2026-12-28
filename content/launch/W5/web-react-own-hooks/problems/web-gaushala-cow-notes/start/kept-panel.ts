/** Shows what localStorage holds. It looks again and again, so it is never far behind. */
const list = document.getElementById("kept")!;
let shown = "";

function draw() {
  const keys = Array.from({ length: localStorage.length }, (_, i) => localStorage.key(i) ?? "").sort();
  const rows = keys.map((key) => [key, localStorage.getItem(key) ?? ""] as const);
  if (JSON.stringify(rows) === shown) return;
  shown = JSON.stringify(rows);
  list.replaceChildren(
    ...rows.map(([key, text]) => {
      const row = document.createElement("li");
      const name = document.createElement("code");
      name.textContent = key;
      row.append(name, " ", text);
      return row;
    }),
  );
}

window.setInterval(draw, 100);
