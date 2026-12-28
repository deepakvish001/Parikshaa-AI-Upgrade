const KEY = "complaint-draft";
const form = document.querySelector("#complaint");
const statusLine = document.querySelector("#status");
const { room, kind, details } = form.elements;

form.addEventListener("change", () => {
  const draft = { room: room.value, kind: kind.value, details: details.value };
  localStorage.setItem(KEY, JSON.stringify(draft));
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  statusLine.textContent = `Complaint sent for room ${room.value}`;
  form.reset();
  localStorage.removeItem(KEY);
});

const saved = localStorage.getItem(KEY);
if (saved !== null) {
  const draft = JSON.parse(saved);
  room.value = draft.room;
  kind.value = draft.kind;
  details.value = draft.details;
}
