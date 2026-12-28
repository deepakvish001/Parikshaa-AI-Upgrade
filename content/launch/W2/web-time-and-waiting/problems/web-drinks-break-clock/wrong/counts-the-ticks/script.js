const call = document.querySelector("#call");
const left = document.querySelector("#left");
const startButton = document.querySelector("#start");

let msLeft = 0;
let timer = null;

function clockText(ms) {
  const seconds = Math.ceil(ms / 1000);
  const rest = String(seconds % 60).padStart(2, "0");
  return `${Math.floor(seconds / 60)}:${rest}`;
}

function update() {
  left.textContent = clockText(msLeft);

  if (msLeft === 0) {
    clearInterval(timer);
    timer = null;
    call.textContent = "Play!";
  }
}

startButton.addEventListener("click", () => {
  if (timer !== null) return;
  msLeft = BREAK_MS;
  call.textContent = "Drinks break";
  update();
  timer = setInterval(() => {
    msLeft -= 1000;
    update();
  }, 1000);
});
