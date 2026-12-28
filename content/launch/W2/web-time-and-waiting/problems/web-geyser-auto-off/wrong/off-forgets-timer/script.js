const geyser = document.querySelector("#geyser");
const state = document.querySelector("#state");
const onButton = document.querySelector("#on");
const offButton = document.querySelector("#off");

// Given: shows the geyser as on or off, in words and in the picture.
function show(isOn) {
  state.textContent = isOn ? "On" : "Off";
  geyser.dataset.state = isOn ? "on" : "off";
}

let timer = null;

onButton.addEventListener("click", () => {
  if (state.textContent === "On") clearTimeout(timer);
  show(true);
  timer = setTimeout(() => show(false), 10000);
});

offButton.addEventListener("click", () => show(false));
