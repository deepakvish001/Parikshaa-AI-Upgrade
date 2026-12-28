// The loudspeaker of the hall: outside React, and it hears whoever calls it.
let times = 0;

/** Rings the buzzer once. */
export function ringBuzzer() {
  times += 1;
  document.querySelector("#rings").textContent = `Buzzer rang ${times} ${times === 1 ? "time" : "times"}`;
}
