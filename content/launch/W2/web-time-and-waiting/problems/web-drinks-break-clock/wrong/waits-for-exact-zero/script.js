const call = document.querySelector("#call");
const left = document.querySelector("#left");
const startButton = document.querySelector("#start");

let endsAt = 0;
let timer = null;

function clockText(ms) {
  const seconds = Math.ceil(ms / 1000);
  const rest = String(seconds % 60).padStart(2, "0");
  return `${Math.floor(seconds / 60)}:${rest}`;
}

function update() {
  const msLeft = endsAt - phoneNow();
  left.textContent = clockText(msLeft);

  if (Math.ceil(msLeft / 1000) === 0) {
    clearInterval(timer);
    timer = null;
    call.textContent = "Play!";
  }
}

startButton.addEventListener("click", () => {
  if (timer !== null) return;
  endsAt = phoneNow() + BREAK_MS;
  call.textContent = "Drinks break";
  timer = setInterval(update, 200);
  update();
});
