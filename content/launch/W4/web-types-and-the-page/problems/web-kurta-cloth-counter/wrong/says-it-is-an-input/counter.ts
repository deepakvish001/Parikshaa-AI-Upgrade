import { billText } from "./bill";

const kurta = document.querySelector("#kurta") as HTMLInputElement | null;
const salwar = document.querySelector("#salwar") as HTMLInputElement | null;
const result = document.querySelector("#result");

if (kurta && salwar && result) {
  const show = (): void => {
    if (kurta.value === "" || salwar.value === "") {
      result.textContent = "Write both lengths.";
      return;
    }
    result.textContent = billText(Number(kurta.value), Number(salwar.value));
  };

  kurta.addEventListener("input", show);
  salwar.addEventListener("input", show);
  show();
}
