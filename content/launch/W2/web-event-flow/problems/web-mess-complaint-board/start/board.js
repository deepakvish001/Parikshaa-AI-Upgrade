// Given: puts the complaints on the board, the first ones and every new one.
const COMPLAINTS = [
  { text: "Monday dal is mostly water", meToo: 12 },
  { text: "No curd left after 1:30 pm", meToo: 3 },
  { text: "Rotis are cold by 9 pm", meToo: 0 },
];

const THUMB = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11v9H3v-9zM7 11l4-8c2 0 3 1 3 3v3h5c1.5 0 2 1 2 2l-2 7c0 1-1 2-2 2H7"/></svg>';
const TICK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13l5 5L20 6"/></svg>';

function addRow({ text, meToo }) {
  const row = document.createElement("li");
  row.innerHTML = `
    <p class="text"></p>
    <div class="buttons">
      <button class="me-too" type="button" aria-pressed="false">${THUMB}<span class="word">Me too</span><span class="count"></span></button>
      <button class="solved" type="button">${TICK}<span class="word">Solved</span></button>
    </div>`;
  row.querySelector(".text").textContent = text;
  row.querySelector(".count").textContent = meToo;
  document.querySelector("#board").prepend(row);
}

for (const complaint of [...COMPLAINTS].reverse()) addRow(complaint);

document.querySelector("#new-complaint").addEventListener("submit", (event) => {
  event.preventDefault();
  const field = document.querySelector("#complaint");
  const text = field.value.trim();
  if (text === "") return;
  addRow({ text, meToo: 0 });
  field.value = "";
  showOpen(); // yours, in script.js
});
