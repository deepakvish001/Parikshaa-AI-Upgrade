import { createRoot } from "react-dom/client";
import PledgePage from "./pledge-page";
import PracticeLine from "./practice-line";

createRoot(document.getElementById("root")!).render(<PledgePage />);
// The practice line is a page of its own, so it works whatever the pledge page does.
createRoot(document.getElementById("bench")!).render(<PracticeLine />);
