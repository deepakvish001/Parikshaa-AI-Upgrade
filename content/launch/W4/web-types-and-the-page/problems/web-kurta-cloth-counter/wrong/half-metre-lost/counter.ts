import { billText } from "./bill";

const kurta = document.querySelector<HTMLInputElement>("#kurta");
const salwar = document.querySelector<HTMLInputElement>("#salwar");
const result = document.querySelector("#result");

if (kurta && salwar && result) {
  const show = (): void => {
    if (kurta.value === "" || salwar.value === "") {
      result.textContent = "Write both lengths.";
      return;
    }
    result.textContent = billText(parseInt(kurta.value), parseInt(salwar.value));
  };

  kurta.addEventListener("input", show);
  salwar.addEventListener("input", show);
  show();
}
