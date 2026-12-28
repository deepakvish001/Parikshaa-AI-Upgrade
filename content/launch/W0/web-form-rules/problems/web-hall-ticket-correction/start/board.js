// The board's office. It lists every value that the form sends, one line for each.
const list = document.querySelector("#received");
const note = document.querySelector("#received-note");

document.querySelector("#correction").addEventListener("submit", (event) => {
  event.preventDefault(); // nothing leaves this page
  list.replaceChildren();
  for (const [name, value] of new FormData(event.target)) {
    const line = document.createElement("li");
    line.textContent = `${name}: ${value}`;
    list.append(line);
  }
  note.textContent = "All other values stayed in the browser.";
});
