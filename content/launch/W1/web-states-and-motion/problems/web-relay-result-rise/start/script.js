const podium = document.querySelector("#podium");
const button = document.querySelector("#show");

button.addEventListener("click", () => {
  const shown = podium.classList.toggle("shown");
  button.textContent = shown ? "Hide the result" : "Show the result";
});
