import { startDesk } from "./checker";

startDesk({
  files: [...document.querySelectorAll<HTMLButtonElement>("#files button")],
  text: document.querySelector<HTMLTextAreaElement>("#text")!,
  check: document.querySelector<HTMLButtonElement>("#check")!,
  fault: document.querySelector<HTMLElement>("#fault")!,
  paper: document.querySelector<HTMLElement>("#paper")!,
});
