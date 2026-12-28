import { createRoot } from "react-dom/client";
import Office from "./office";
import PracticeLine from "./practice-line";

// An error that is caught by a boundary is dealt with: no need to report it in the console too.
createRoot(document.getElementById("root")!, { onCaughtError: () => {} }).render(<Office />);
// The practice line is a page of its own, so it works whatever the office page does.
createRoot(document.getElementById("bench")!).render(<PracticeLine />);
