import { createRoot } from "react-dom/client";
import { choose } from "./day";
import Card from "./card";

const root = createRoot(document.getElementById("root"));
root.render(<Card />);

const buttons = document.querySelectorAll("[data-evening]");
for (const button of buttons) {
  button.addEventListener("click", () => {
    choose(button.dataset.evening);
    for (const other of buttons) other.setAttribute("aria-pressed", String(other === button));
    root.render(<Card />);
  });
}
