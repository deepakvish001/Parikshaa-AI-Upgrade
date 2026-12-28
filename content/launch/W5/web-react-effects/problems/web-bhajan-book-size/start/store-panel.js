// Shows what localStorage holds for the book. It looks again and again, so it is never far behind.
const list = document.querySelector("#store");
let shown = "";

function draw() {
  const rows = ["book-size", "book-night"].map((key) => [key, localStorage.getItem(key)]);
  if (JSON.stringify(rows) === shown) return;
  shown = JSON.stringify(rows);
  list.replaceChildren(
    ...rows.flatMap(([key, value]) => {
      const name = document.createElement("dt");
      name.textContent = key;
      const kept = document.createElement("dd");
      kept.id = `kept-${key}`;
      kept.className = value === null ? "none" : "";
      kept.textContent = value ?? "nothing yet";
      return [name, kept];
    }),
  );
}

draw();
setInterval(draw, 100);
