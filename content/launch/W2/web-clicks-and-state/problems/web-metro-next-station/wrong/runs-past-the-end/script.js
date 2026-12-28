const station = document.querySelector("#station");
const note = document.querySelector("#note");
const next = document.querySelector("#next");

// The place in STATIONS of the station on the sign.
let place = 0;

function goOn() {
  place += 1;
  station.textContent = STATIONS[place];
  if (place === STATIONS.length - 1) {
    note.textContent = "Last stop, please get down";
  }
}

next.addEventListener("click", goOn);
