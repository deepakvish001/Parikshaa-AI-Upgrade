import { createRoot } from "react-dom/client";
import HallForm from "./hall-form";
import PracticeLine from "./practice-line";

createRoot(document.getElementById("root")!).render(<HallForm />);
// The practice line is a page of its own, so it works whatever the form does.
createRoot(document.getElementById("bench")!).render(<PracticeLine />);
