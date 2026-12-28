import { billText } from "./bill";

const kurta = document.querySelector("#kurta");
const salwar = document.querySelector("#salwar");
const result = document.querySelector("#result");

if (kurta && salwar && result) {
  const show = (): void => {
    result.textContent = billText(kurta.value, salwar.value);
  };

  kurta.addEventListener("input", show);
  salwar.addEventListener("input", show);
  show();
}
