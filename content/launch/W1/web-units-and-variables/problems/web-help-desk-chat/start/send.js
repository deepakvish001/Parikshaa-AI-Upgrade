// Puts a new message at the end of the list. Nothing to change here.
const list = document.querySelector(".messages");
const form = document.querySelector(".bar");
const field = form.querySelector("input");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const words = field.value.trim();
  if (words === "") return;
  const bubble = document.createElement("p");
  bubble.className = "bubble mine";
  bubble.textContent = words;
  list.append(bubble);
  list.scrollTop = list.scrollHeight;
  field.value = "";
});
