import { createRoot } from "react-dom/client";
import PeopleGroup from "./people-group";

// The same component stands on the page twice.
createRoot(document.getElementById("root")).render(
  <div className="groups">
    <PeopleGroup title="Going by train" />
    <PeopleGroup title="Going by bus" />
  </div>,
);
