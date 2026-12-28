// The mela office. It shows each booking that the browser lets through.
const receipt = document.querySelector("#receipt");

document.querySelector("#booking").addEventListener("submit", (event) => {
  event.preventDefault(); // nothing leaves this page
  const sent = new FormData(event.target);
  const helpers = sent.get("helpers") || "none";
  receipt.textContent = `${sent.get("stall")}: ${sent.get("feet")} feet from ${sent.get("day")}. Helpers: ${helpers}.`;
});
