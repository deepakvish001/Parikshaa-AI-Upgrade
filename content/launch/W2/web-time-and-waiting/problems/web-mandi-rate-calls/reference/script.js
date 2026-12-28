const veg = document.querySelector("#veg");
const refresh = document.querySelector("#refresh");

const QUIET = 2000;
const REST = 10000;
let typing;
let resting = false;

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
  if (text === "" || resting) return;

  clearTimeout(typing);
  askRates(text);
  resting = true;
  setTimeout(() => {
    resting = false;
  }, REST);
});
