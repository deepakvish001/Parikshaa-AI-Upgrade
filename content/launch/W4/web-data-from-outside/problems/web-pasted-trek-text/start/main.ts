import { readTrek, showReading } from "./reading";

const samples: Record<string, string> = {
  good: '{"place":"Kalsubai Peak","km":6.5,"seats":12}',
  cut: '{"place":"Kalsubai Peak","km":6.',
  quotes: '{"place":"Rajmachi Fort","km":"7.5","seats":4}',
};

const text = document.querySelector<HTMLTextAreaElement>("#text")!;
const card = document.querySelector<HTMLElement>("#card")!;
const reason = document.querySelector<HTMLElement>("#reason")!;

for (const button of document.querySelectorAll<HTMLButtonElement>(".samples button")) {
  button.addEventListener("click", () => {
    text.value = samples[button.value] ?? "";
  });
}

document.querySelector("#show")!.addEventListener("click", () => {
  showReading(readTrek(text.value), card, reason);
});

text.value = samples.good ?? "";
