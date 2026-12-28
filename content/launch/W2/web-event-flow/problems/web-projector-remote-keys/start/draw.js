// Draws one slide and the line above the screen. This file is fixed.
// drawSlide(0) draws the first slide.
function drawSlide(index) {
  const { chapter, title, text } = SLIDES[index];
  const chapters = [...new Set(SLIDES.map((slide) => slide.chapter))];
  document.querySelector("#slide").dataset.picture = chapters.indexOf(chapter) + 1;
  document.querySelector("#chapter").textContent = chapter;
  document.querySelector("#title").textContent = title;
  document.querySelector("#text").textContent = text;
  document.querySelector("#where").textContent = `Slide ${index + 1} of ${SLIDES.length}`;
}

drawSlide(0);
