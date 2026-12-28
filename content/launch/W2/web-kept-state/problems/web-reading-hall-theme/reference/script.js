const KEY = "reading-light";
const lights = document.querySelectorAll("input[name=light]");

function setLight(name) {
  document.documentElement.dataset.theme = name;
  for (const light of lights) light.checked = light.value === name;
}

for (const light of lights) {
  light.addEventListener("change", () => {
    setLight(light.value);
    localStorage.setItem(KEY, light.value);
  });
}

setLight(localStorage.getItem(KEY) ?? "day");
