// The button at the end. This file is fixed and has nothing to do with your task.
document.querySelector("#complaint").addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector("#sent").textContent = "This is a practice page. Nothing was sent.";
});
