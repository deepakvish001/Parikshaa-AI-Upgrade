import { createElement } from "react";
import { createRoot } from "react-dom/client";
import OfficeHours from "./office-hours";

const hours = createRoot(document.getElementById("hours-box"));
hours.render(createElement(OfficeHours()));

const notice = createRoot(document.getElementById("notice-box"));
notice.render(
  createElement("p", { className: "notice" }, "Ration card camp on Friday ", createElement("strong", null, "11 am")),
);
