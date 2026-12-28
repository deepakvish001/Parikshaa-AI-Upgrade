import { createRoot } from "react-dom/client";
import "./page-clock";
import ReportPage from "./report-page";

const root = createRoot(document.getElementById("root")!);
const door = document.getElementById("door")!;
let isOpen = false;

function turnDoor() {
  isOpen = !isOpen;
  root.render(isOpen ? <ReportPage /> : <p className="closed">The page is closed.</p>);
  door.textContent = isOpen ? "Close the page" : "Open the page";
}

door.addEventListener("click", turnDoor);
turnDoor();
