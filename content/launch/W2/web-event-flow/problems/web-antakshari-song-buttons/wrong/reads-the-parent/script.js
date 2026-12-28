const songs = document.querySelectorAll(".song");
const now = document.querySelector("#now");

function choose(chosen) {
  const { song, film, next } = chosen.dataset;
  now.textContent = `Now singing: ${song} (${film}). Next letter: ${next}`;
  songs.forEach((button) => button.setAttribute("aria-pressed", String(button === chosen)));
}

songs.forEach((button) => {
  button.addEventListener("click", (event) => {
    const part = event.target;
    choose(part.tagName === "BUTTON" ? part : part.parentElement);
  });
});
