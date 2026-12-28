import { createRoot } from "react-dom/client";
import { ShopSign, OpeningHours } from "./board";

createRoot(document.getElementById("root")).render(
  <div className="board">
    <ShopSign />
    <OpeningHours />
  </div>
);
