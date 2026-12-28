/**
 * Suggestions for a field: typing opens the list, the arrows, Enter, Escape and the pointer work in it.
 *
 * `names()` is asked at each change of the text: it returns the names that may be suggested just then.
 * `choose(name)` is called for the chosen name, when the field is empty again and the list is closed.
 */
function suggest(field, list, names, choose) {
  let active = 0;

  function setActive(at) {
    active = at;
    [...list.children].forEach((row, i) => row.setAttribute("aria-selected", String(i === at)));
    if (list.children.length === 0) field.removeAttribute("aria-activedescendant");
    else field.setAttribute("aria-activedescendant", list.children[at].id);
  }

  function show(found) {
    list.replaceChildren(...found.map((name, i) => {
      const row = document.createElement("li");
      row.id = `name-${i}`;
      row.setAttribute("role", "option");
      row.textContent = name;
      return row;
    }));
    list.hidden = found.length === 0;
    field.setAttribute("aria-expanded", String(!list.hidden));
    setActive(0);
  }

  function take(at) {
    const name = list.children[at].textContent;
    field.value = "";
    show([]);
    choose(name);
  }

  field.addEventListener("input", () => {
    const text = field.value.trim().toLowerCase();
    show(text === "" ? [] : names().filter((name) => name.toLowerCase().includes(text)));
  });
  field.addEventListener("blur", () => show([]));
  field.addEventListener("keydown", (event) => {
    const n = list.children.length;
    if (n === 0) return;
    if (event.key === "ArrowDown") setActive((active + 1) % n);
    else if (event.key === "ArrowUp") setActive((active - 1 + n) % n);
    else if (event.key === "Enter") take(active);
    else if (event.key === "Escape") show([]);
    else return;
    event.preventDefault();
  });

  const placeOf = (event) => [...list.children].indexOf(event.target);
  list.addEventListener("mousedown", (event) => event.preventDefault());
  list.addEventListener("mousemove", (event) => placeOf(event) !== -1 && setActive(placeOf(event)));
  list.addEventListener("click", (event) => placeOf(event) !== -1 && take(placeOf(event)));
}
