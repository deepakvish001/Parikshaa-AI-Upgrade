// The two buttons change the font size of the whole page: 16px, 20px or 24px.
const sizes = [16, 20, 24];
let step = 0;

function show() {
  document.documentElement.style.fontSize = `${sizes[step]}px`;
}

document.querySelector("#bigger").addEventListener("click", () => {
  step = Math.min(step + 1, sizes.length - 1);
  show();
});

document.querySelector("#normal").addEventListener("click", () => {
  step = 0;
  show();
});
