import { createElement } from "react";
import { createRoot } from "react-dom/client";
import OfficeHours from "./office-hours";

const hours = createRoot(document.getElementById("hours-box"));
hours.render(createElement(OfficeHours));

