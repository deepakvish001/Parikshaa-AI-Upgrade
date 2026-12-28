// The clinic's script. It finds the parts of the page by their id.
const now = document.querySelector("#now");
const queue = document.querySelector("#queue");
const timings = document.querySelector("#timings");
const timingsButton = document.querySelector("#timings-button");

// Refresh: the first token of the list goes inside.
document.querySelector("#refresh").addEventListener("click", () => {
  const next = queue.firstElementChild;
  if (next === null) {
    now.textContent = "No token is waiting";
    return;
  }
  now.textContent = `${next.textContent} is inside`;
  next.remove();
});

// Doctor's timings: each press opens or closes them, and says so in aria-expanded.
timingsButton.addEventListener("click", () => {
  timings.hidden = !timings.hidden;
  timingsButton.setAttribute("aria-expanded", String(!timings.hidden));
});
