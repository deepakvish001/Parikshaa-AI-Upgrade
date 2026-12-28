import { createElement } from "react";
import { createRoot } from "react-dom/client";
import OfficeHours from "./office-hours";

const root = createRoot(document.getElementById("hours-box"));
root.render(createElement(OfficeHours));

root.render(
  createElement("p", { className: "notice" }, "Ration card camp on Friday ", createElement("strong", null, "11 am")),
);
