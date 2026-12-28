import { createRoot } from "react-dom/client";
import FerryBoard from "./ferry-board";
import PracticeLine from "./practice-line";

createRoot(document.getElementById("root")!).render(
  <>
    <FerryBoard />
    <PracticeLine />
  </>,
);
