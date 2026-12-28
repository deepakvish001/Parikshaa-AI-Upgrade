// Someone taps anywhere in the coach: onTap gets the very element under the finger.
// A press of Enter or Space on a berth counts as a tap on that berth.
document.querySelector("#coach").addEventListener("click", (event) => {
  onTap(event.target);
  // Tells screen readers what the class "mine" shows to the eye.
  for (const berth of document.querySelectorAll(".berth[aria-pressed]")) {
    berth.setAttribute("aria-pressed", String(berth.classList.contains("mine")));
  }
});
