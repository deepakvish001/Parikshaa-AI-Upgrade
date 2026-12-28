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

editor.addEventListener("cancel", (event) => {
  event.preventDefault();
  leave();
});
