const veg = document.querySelector("#veg");
const refresh = document.querySelector("#refresh");

const QUIET = 2000;
const REST = 10000;
let typing;
let resting;
let isResting = false;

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

  const mayAsk = !isResting;
  clearTimeout(resting);
  isResting = true;
  resting = setTimeout(() => {
    isResting = false;
  }, REST);
  if (!mayAsk) return;

  clearTimeout(typing);
  askRates(text);
});
