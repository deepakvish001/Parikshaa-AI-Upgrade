import { showSlip } from "./slip";

/** Sends what the form holds to the slip beside it. */
export function listen(form: HTMLFormElement): void {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    showSlip({
      name: (data.get("name") as string).trim(),
      guest: (data.get("guest") as string).trim() || null,
      bring: data.getAll("bring") as string[],
      bus: data.get("bus") === "on",
    });
  });
}
