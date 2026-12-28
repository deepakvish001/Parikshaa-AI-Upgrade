const posterTitle = document.querySelector("#poster-title");
const posterLine = document.querySelector("#poster-line");
const editButton = document.querySelector("#edit");

const editor = document.querySelector("#editor");
const form = editor.querySelector("form");
const titleField = document.querySelector("#title-field");
const lineField = document.querySelector("#line-field");
const closeButton = document.querySelector("#close");

const ask = document.querySelector("#ask");
const keepButton = document.querySelector("#keep");
const throwButton = document.querySelector("#throw");

editButton.addEventListener("click", () => {
  titleField.value = posterTitle.textContent;
  lineField.value = posterLine.textContent;
  editor.showModal();
});

/** Is there anything in the form that is not on the poster? */
function isChanged() {
  return titleField.value !== posterTitle.textContent || lineField.value !== posterLine.textContent;
}

function leave() {
  if (isChanged()) ask.showModal();
  else editor.close();
}

// The form closes its dialog by itself (method="dialog").
form.addEventListener("submit", () => {
  posterTitle.textContent = titleField.value;
  posterLine.textContent = lineField.value;
});

closeButton.addEventListener("click", leave);
keepButton.addEventListener("click", () => ask.close());
throwButton.addEventListener("click", () => {
  ask.close();
  editor.close();
});

// Escape is handled here for both dialogs. Left to the browser, one of several Escapes in a row closes the form unasked.
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !editor.open) return;
  event.preventDefault();
  if (ask.open) ask.close();
  else leave();
});

// The back gesture of a phone comes without a key.
editor.addEventListener("cancel", (event) => {
  event.preventDefault();
  leave();
});
