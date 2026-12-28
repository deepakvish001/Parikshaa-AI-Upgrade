const buttons = document.querySelectorAll(".actions");
const said = document.querySelector("#said");

for (const button of buttons) {
  const file = button.closest(".file");
  const menu = file.querySelector(".menu");
  const items = [...menu.children];

  function open(item) {
    menu.hidden = false;
    button.setAttribute("aria-expanded", "true");
    item.focus();
  }

  function close() {
    menu.hidden = true;
    button.setAttribute("aria-expanded", "false");
  }

  /** The item a key leads to from place `at`; undefined for a key that is not ours. */
  function next(key, at) {
    if (key === "ArrowDown") return items[(at + 1) % items.length];
    if (key === "ArrowUp") return items.at(at - 1);
    if (key === "Home") return items[0];
    if (key === "End") return items.at(-1);
    if (!/^[a-z]$/i.test(key)) return undefined;
    const fromHere = [...items.slice(at + 1), ...items.slice(0, at + 1)];
    return fromHere.find((item) => item.textContent.toLowerCase().startsWith(key.toLowerCase()));
  }

  // Enter and Space on a button make a click too.
  button.addEventListener("click", () => {
    if (menu.hidden) open(items[0]);
    else close();
  });

  button.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    open(event.key === "ArrowDown" ? items[0] : items.at(-1));
  });

  menu.addEventListener("keydown", (event) => {
    if (event.key === "Tab") {
      close();
      return;
    }
    if (event.key === "Escape") {
      close();
      button.focus();
      return;
    }
    const item = next(event.key, items.indexOf(event.target));
    if (item === undefined) return;
    event.preventDefault();
    item.focus();
  });

  menu.addEventListener("click", (event) => {
    if (!items.includes(event.target)) return;
    said.textContent = `${event.target.textContent}: ${file.querySelector(".name").textContent}`;
    close();
    button.focus();
  });

  document.addEventListener("click", (event) => {
    if (!button.contains(event.target) && !menu.contains(event.target)) close();
  });
}
