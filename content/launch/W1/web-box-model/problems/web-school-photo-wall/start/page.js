// A press on a tile turns aria-pressed on or off. "Hang two more" adds two tiles with the same classes.
const wall = document.querySelector(".wall");

const count = () => {
  const chosen = wall.querySelectorAll('.tile[aria-pressed="true"]').length;
  document.querySelector("#count").textContent = `${chosen} ${chosen === 1 ? "photo" : "photos"} chosen`;
};

wall.addEventListener("click", (event) => {
  const tile = event.target.closest(".tile");
  if (tile === null) return;
  tile.setAttribute("aria-pressed", String(tile.getAttribute("aria-pressed") !== "true"));
  count();
});

document.querySelector("#more").addEventListener("click", (event) => {
  for (const [file, name] of [["trophy.svg", "Quiz team cup"], ["cricket.svg", "Teachers against class 9"]]) {
    const item = wall.querySelector("li").cloneNode(true);
    item.querySelector(".tile").setAttribute("aria-pressed", "false");
    item.querySelector("img").src = file;
    item.querySelector(".name").textContent = name;
    wall.append(item);
  }
  event.currentTarget.disabled = true;
});
