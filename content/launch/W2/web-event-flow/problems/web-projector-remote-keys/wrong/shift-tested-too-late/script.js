const slide = document.querySelector("#slide");
const notes = document.querySelector("#notes");
const last = SLIDES.length - 1;
let current = 0;

function goTo(index) {
  current = Math.max(0, Math.min(index, last));
  drawSlide(current);
}

function chapterStart(index) {
  return SLIDES.findIndex((one) => one.chapter === SLIDES[index].chapter);
}

function nextChapter() {
  const start = SLIDES.findIndex((one, index) => index > current && one.chapter !== SLIDES[current].chapter);
  return start === -1 ? current : start;
}

function backChapter() {
  const start = chapterStart(current);
  return start === current && current > 0 ? chapterStart(current - 1) : start;
}

document.addEventListener("keydown", (event) => {
  if (event.target === notes) return;
  if (event.ctrlKey || event.altKey || event.metaKey) return;

  if (event.key === "ArrowRight") goTo(current + 1);
  else if (event.key === "ArrowLeft") goTo(current - 1);
  else if (event.shiftKey && event.key === "ArrowRight") goTo(nextChapter());
  else if (event.shiftKey && event.key === "ArrowLeft") goTo(backChapter());
  else if (event.key === "Home") goTo(0);
  else if (event.key === "End") goTo(last);
  else if (event.key.toLowerCase() === "b") slide.hidden = !slide.hidden;
  else return;

  event.preventDefault();
});
