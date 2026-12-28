// The meter reads the page as it is and writes the contrast of each part.
const numbers = (colour) => colour.match(/[\d.]+/g).map(Number);

function light(colour) {
  const [r, g, b] = numbers(colour).map((value) => {
    const share = value / 255;
    return share <= 0.04045 ? share / 12.92 : ((share + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function backgroundOf(element) {
  for (let box = element; box; box = box.parentElement) {
    const colour = getComputedStyle(box).backgroundColor;
    if (numbers(colour)[3] !== 0) return colour;
  }
  return "rgb(255, 255, 255)";
}

function contrast(element) {
  const text = light(getComputedStyle(element).color);
  const back = light(backgroundOf(element));
  return (Math.max(text, back) + 0.05) / (Math.min(text, back) + 0.05);
}

const readings = document.querySelector("#readings");
for (const part of document.querySelectorAll("[data-part]")) {
  const ratio = contrast(part);
  const needs = Number(part.dataset.needs);
  const row = document.createElement("li");
  const name = document.createElement("span");
  const value = document.createElement("strong");
  const verdict = document.createElement("span");
  name.textContent = part.dataset.part;
  value.textContent = `${(Math.floor(ratio * 10) / 10).toFixed(1)} : 1`;
  verdict.textContent = ratio >= needs ? "Readable" : `Needs ${needs}`;
  verdict.className = ratio >= needs ? "good" : "weak";
  row.append(name, value, verdict);
  readings.append(row);
}
