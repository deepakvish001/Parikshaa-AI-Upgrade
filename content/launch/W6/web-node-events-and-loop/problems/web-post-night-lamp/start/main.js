import { createLamp, startHeartbeat } from "./lamp.js";
import { countingLamp, guard } from "./watchman.js";

// node main.js <scene>
const scenes = {
  // Blinks until its third blink stops it.
  stop() {
    const lamp = countingLamp(createLamp, 10, { stopAt: 3 });
    lamp.start();
  },

  // Is started a second time while it is lit.
  again() {
    const lamp = countingLamp(createLamp, 10, { stopAt: 4 });
    lamp.stop();
    lamp.start();
    lamp.start();
  },

  // Goes out by itself.
  burn() {
    let blinked = false;
    const lamp = createLamp(10, () => {
      if (!blinked) console.log("the lamp blinks");
      blinked = true;
    });
    lamp.start(100);
  },

  // The heartbeat goes on beside the night's work and ends with it.
  heartbeat() {
    let beats = 0;
    startHeartbeat(10, () => { beats += 1; });
    let rounds = 0;
    const work = setInterval(() => {
      rounds += 1;
      if (beats < 3 && rounds < 100) return;
      clearInterval(work);
      console.log(beats < 3 ? `only ${beats} beats heard` : "heartbeat heard");
      console.log("work done");
    }, 10);
  },
};

guard();
scenes[process.argv[2] ?? "stop"]();
