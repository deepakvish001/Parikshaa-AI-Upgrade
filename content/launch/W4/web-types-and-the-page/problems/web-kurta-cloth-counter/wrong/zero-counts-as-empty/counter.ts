import { billText } from "./bill";

const kurta = document.querySelector<HTMLInputElement>("#kurta");
const salwar = document.querySelector<HTMLInputElement>("#salwar");
const result = document.querySelector("#result");

if (kurta && salwar && result) {
  const show = (): void => {
    const first = Number(kurta.value);
    const second = Number(salwar.value);
    result.textContent = first && second ? billText(first, second) : "Write both lengths.";
  };

  kurta.addEventListener("input", show);
  salwar.addEventListener("input", show);
  show();
}
