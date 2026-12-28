// The scorer's phone. Read only.

// How long a drinks break is, in milliseconds: 2 minutes 30 seconds.
const BREAK_MS = 150000;

let slept = 0;

// The time on the phone's own clock, in milliseconds. It is always right, also after a sleep.
function phoneNow() {
  return Date.now() + slept;
}

// While a phone sleeps, no script on the page runs. When it wakes, its clock has moved on.
document.querySelector("#sleep").addEventListener("click", () => {
  slept += 40000;
});
