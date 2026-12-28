import { createRoot } from "react-dom/client";
import PracticeLine from "./practice-line";
import TidePage from "./tide-page";

createRoot(document.getElementById("root")!).render(<TidePage />);
// The practice line is a page of its own, so it works whatever the tide page does.
createRoot(document.getElementById("bench")!).render(<PracticeLine />);
