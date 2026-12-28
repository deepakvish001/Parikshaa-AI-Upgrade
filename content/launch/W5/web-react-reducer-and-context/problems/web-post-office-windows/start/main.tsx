import { createRoot } from "react-dom/client";
import Hall from "./hall";

// A fault that a FaultLine catches is shown on the page, so the console stays quiet.
createRoot(document.getElementById("root")!, { onCaughtError: () => {} }).render(<Hall />);
