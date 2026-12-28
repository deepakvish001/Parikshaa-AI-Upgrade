const veg = document.querySelector("#veg");
const refresh = document.querySelector("#refresh");

const QUIET = 2000;
let typing;

veg.addEventListener("input", () => {
  clearTimeout(typing);
  const text = veg.value.trim();

  if (text === "") {
    clearRates();
    return;
  }
  typing = setTimeout(() => askRates(text), QUIET);
});

refresh.addEventListener("click", () => {
  const text = veg.value.trim();
  if (text === "") return;

  clearTimeout(typing);
  askRates(text);
});
