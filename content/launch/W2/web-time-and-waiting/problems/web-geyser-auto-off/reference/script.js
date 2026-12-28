const geyser = document.querySelector("#geyser");
const state = document.querySelector("#state");
const onButton = document.querySelector("#on");
const offButton = document.querySelector("#off");

// Given: shows the geyser as on or off, in words and in the picture.
function show(isOn) {
  state.textContent = isOn ? "On" : "Off";
  geyser.dataset.state = isOn ? "on" : "off";
}

const HOT_FOR = 10000;
let timer;

function switchOff() {
  clearTimeout(timer);
  show(false);
}

function switchOn() {
  clearTimeout(timer);
  show(true);
  timer = setTimeout(switchOff, HOT_FOR);
}

onButton.addEventListener("click", switchOn);
offButton.addEventListener("click", switchOff);
