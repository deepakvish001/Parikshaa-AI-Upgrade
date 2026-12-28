const KEY = "complaint-draft";
const form = document.querySelector("#complaint");
const statusLine = document.querySelector("#status");
const { room, kind, details } = form.elements;

// Your code: save the draft while someone writes, and fill it in when the page opens.

form.addEventListener("submit", (event) => {
  event.preventDefault();
  // Your code: say that it is sent, empty the form, remove the draft.
});
