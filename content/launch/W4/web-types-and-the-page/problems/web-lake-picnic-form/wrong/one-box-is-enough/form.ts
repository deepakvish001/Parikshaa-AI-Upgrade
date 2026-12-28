import { showSlip, type Slip } from "./slip";

/** The text of one field, without spaces around it. "" when the form has no such text. */
function textOf(data: FormData, name: string): string {
  const entry = data.get(name);
  return typeof entry === "string" ? entry.trim() : "";
}

function readSlip(data: FormData): Slip {
  const guest = textOf(data, "guest");
  return {
    name: textOf(data, "name"),
    guest: guest === "" ? null : guest,
    bring: data.has("bring") ? [textOf(data, "bring")] : [],
    bus: data.get("bus") !== null,
  };
}

/** Sends what the form holds to the slip beside it. */
export function listen(form: HTMLFormElement): void {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    showSlip(readSlip(new FormData(form)));
  });
}
