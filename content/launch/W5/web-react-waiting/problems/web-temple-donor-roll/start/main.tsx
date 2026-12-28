import { createRoot } from "react-dom/client";
import DonorRoll from "./donor-roll";
import PracticeLine from "./practice-line";
import { firstPage } from "./server";

createRoot(document.getElementById("root")!).render(
  <>
    <DonorRoll first={firstPage} />
    <PracticeLine />
  </>,
);
