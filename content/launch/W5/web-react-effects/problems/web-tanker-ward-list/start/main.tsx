import { createRoot } from "react-dom/client";
import "./page-clock";
import TankerList from "./tanker-list";

createRoot(document.getElementById("root")!).render(<TankerList />);
