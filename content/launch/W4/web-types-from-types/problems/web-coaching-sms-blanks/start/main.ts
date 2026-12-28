import { fill } from "./sms";
import { templates } from "./templates";

const message = document.querySelector<HTMLSelectElement>("#message")!;
const preview = document.querySelector<HTMLParagraphElement>("#preview")!;
const typed = (id: string) => document.querySelector<HTMLInputElement>(`#${id}`)!.value;

const write: Record<string, () => string> = {
  class: () => fill(templates.class, { name: typed("name"), time: typed("time"), room: typed("room") }),
  absent: () => fill(templates.absent, { name: typed("name"), subject: typed("subject") }),
  fee: () => fill(templates.fee, { amount: typed("amount"), name: typed("name") }),
  holiday: () => fill(templates.holiday, {}),
};

function show(): void {
  document.querySelectorAll<HTMLElement>("[data-for]").forEach((field) => {
    field.hidden = !field.dataset.for!.split(" ").includes(message.value);
  });
  preview.textContent = write[message.value]();
}

message.addEventListener("change", show);
document.querySelectorAll("input").forEach((input) => input.addEventListener("input", show));
show();
