import { createRoot } from "react-dom/client";
import "./page-clock";
import HerbSearch from "./herb-search";

const clock = document.querySelector<HTMLParagraphElement>("#clock")!;
let halves = 0;
setInterval(() => {
  halves += 1;
  clock.textContent = `${(halves / 2).toFixed(1)} seconds`;
}, 500);

createRoot(document.querySelector<HTMLDivElement>("#root")!).render(<HerbSearch />);
