import { createRoot } from "react-dom/client";
import PracticeLine from "./practice-line";
import TrekPage from "./trek-page";

createRoot(document.getElementById("root")!).render(
  <>
    <TrekPage />
    <PracticeLine />
  </>,
);
