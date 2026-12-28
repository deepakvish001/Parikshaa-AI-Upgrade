import { showSlip } from "./slip";

/** Sends what the form holds to the slip beside it. */
export function listen(form: HTMLFormElement): void {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    showSlip({
      name: `${data.get("name")}`,
      guest: `${data.get("guest")}`,
      bring: [`${data.get("bring")}`],
      bus: data.get("bus"),
    });
  });
}
