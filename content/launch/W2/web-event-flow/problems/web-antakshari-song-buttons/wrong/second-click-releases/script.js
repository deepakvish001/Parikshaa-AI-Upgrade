const songs = document.querySelectorAll(".song");
const now = document.querySelector("#now");

function choose(chosen) {
  const { song, film, next } = chosen.dataset;
  now.textContent = `Now singing: ${song} (${film}). Next letter: ${next}`;
  const pressed = chosen.getAttribute("aria-pressed") === "true";
  songs.forEach((button) => button.setAttribute("aria-pressed", "false"));
  chosen.setAttribute("aria-pressed", String(!pressed));
}

songs.forEach((button) => {
  button.addEventListener("click", (event) => choose(event.currentTarget));
});
