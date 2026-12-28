const messages = document.querySelector(".messages");
const composer = document.querySelector(".composer");
const field = document.querySelector(".field");

// The newest message is at the end: show the end.
const toEnd = () => { messages.scrollTop = messages.scrollHeight; };

// The field is as tall as its text; `max-height` in the CSS stops it at 4 lines.
const fitField = () => {
  field.style.height = "auto";
  field.style.height = `${field.scrollHeight + 2}px`;
};

field.addEventListener("input", fitField);

composer.addEventListener("submit", (event) => {
  event.preventDefault();
  const words = field.value.trim();
  if (words === "") return;

  const message = document.createElement("div");
  message.className = "msg mine";
  const text = document.createElement("p");
  text.textContent = words;
  const time = document.createElement("time");
  time.textContent = "now";
  message.append(text, time);
  messages.append(message);

  field.value = "";
  fitField();
  field.focus();
  toEnd();
});

toEnd();
