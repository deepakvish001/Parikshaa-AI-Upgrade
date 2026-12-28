import { createRoot } from "react-dom/client";
import { price } from "./homestay";
import { rupees } from "./dates";
import StayPicker from "./stay-picker";

createRoot(document.getElementById("root")!).render(
  <>
    <h1>Deodar House</h1>
    <p className="intro">A homestay in the hills. One night costs {rupees(price)}.</p>
    <StayPicker />
    <p className="legend"><span className="swatch" /> That night is booked by someone else</p>
  </>,
);
