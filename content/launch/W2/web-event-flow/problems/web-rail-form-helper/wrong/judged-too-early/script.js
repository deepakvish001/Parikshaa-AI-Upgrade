const parts = document.querySelectorAll(".part");

function isFinished(part) {
  const needed = [...part.querySelectorAll("[required]")];
  return needed.every((field) => field.value.trim() !== "");
}

function setHere(part, here) {
  part.classList.toggle("here", here);
  part.querySelector(".help").hidden = !here;
}

parts.forEach((part) => {
  let visits = 0;

  part.addEventListener("focusin", (event) => {
    // relatedTarget: where the focus comes from, or null.
    if (part.contains(event.relatedTarget)) return;
    visits += 1;
    part.querySelector(".visits").textContent = `Visits: ${visits}`;
    setHere(part, true);
  });

  part.addEventListener("focusout", (event) => {
    // relatedTarget: where the focus goes to, or null.
    part.querySelector(".state").textContent = isFinished(part) ? "Finished" : "Not finished";
    if (part.contains(event.relatedTarget)) return;
    setHere(part, false);
  });
});
