// Given: reads the colour of each example text when the page opens, and how strong it is against the white field.
const list = document.querySelector("#sun");

function light([r, g, b]) {
  const [x, y, z] = [r, g, b].map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
  return 0.2126 * x + 0.7152 * y + 0.0722 * z;
}

for (const field of document.querySelectorAll("[placeholder]")) {
  const { color, opacity } = getComputedStyle(field, "::placeholder");
  const seen = color.match(/[\d.]+/g).slice(0, 3).map((v) => 255 - (255 - v) * opacity);
  const sample = document.createElement("span");
  sample.className = "sample";
  sample.textContent = field.placeholder;
  sample.style.color = color;
  sample.style.opacity = opacity;
  const strength = document.createElement("b");
  strength.textContent = `${(1.05 / (light(seen) + 0.05)).toFixed(1)} to 1`;
  const row = document.createElement("li");
  row.append(sample, " ", strength);
  list.append(row);
}
