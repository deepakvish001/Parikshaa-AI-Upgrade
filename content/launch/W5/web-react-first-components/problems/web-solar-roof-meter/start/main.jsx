import { createRoot } from "react-dom/client";
import { nextDay } from "./solar";
import SolarMeter from "./solar-meter";

const root = createRoot(document.getElementById("root"));
root.render(<SolarMeter />);

document.getElementById("next").addEventListener("click", () => {
  nextDay();
  root.render(<SolarMeter />);
});
