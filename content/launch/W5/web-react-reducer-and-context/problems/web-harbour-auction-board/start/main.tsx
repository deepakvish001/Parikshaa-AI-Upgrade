import { createRoot } from "react-dom/client";
import { mountBench } from "./bench";
import Harbour from "./harbour";

mountBench(document.getElementById("bench")!);
createRoot(document.getElementById("root")!).render(<Harbour />);
