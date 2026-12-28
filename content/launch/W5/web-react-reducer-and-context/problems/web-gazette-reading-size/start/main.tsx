import { createRoot } from "react-dom/client";
import FrontPage from "./front-page";
import Reading from "./reading";

createRoot(document.getElementById("root")!).render(
  <Reading>
    <FrontPage />
  </Reading>,
);
