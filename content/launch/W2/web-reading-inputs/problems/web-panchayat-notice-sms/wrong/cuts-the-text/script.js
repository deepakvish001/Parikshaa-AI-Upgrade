const LIMIT = 160;

const notice = document.querySelector("#notice");
const left = document.querySelector("#left");
const send = document.querySelector("#send");
const templates = document.querySelectorAll(".template");

function update() {
  if (notice.value.length > LIMIT) notice.value = notice.value.slice(0, LIMIT);
  const text = notice.value;
  const over = text.length - LIMIT;

  left.textContent = over > 0 ? `${over} too many` : `${-over} left`;
  left.classList.toggle("over", over > 0);
  send.disabled = over > 0 || text.trim() === "";
}

notice.addEventListener("input", update);

for (const template of templates) {
  template.addEventListener("click", () => {
    notice.value = template.dataset.text;
    // The script changed the text, so no input event comes. Say it ourselves.
    update();
  });
}
