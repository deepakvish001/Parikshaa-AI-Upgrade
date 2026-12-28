import { createRoot } from "react-dom/client";
import { nextBoat } from "./boats";
import GhatBoard from "./ghat-board";

const root = createRoot(document.getElementById("root"));
root.render(<GhatBoard />);

// Each click brings the next boat and draws the board again.
document.getElementById("next").addEventListener("click", () => {
  nextBoat();
  root.render(<GhatBoard />);
});
