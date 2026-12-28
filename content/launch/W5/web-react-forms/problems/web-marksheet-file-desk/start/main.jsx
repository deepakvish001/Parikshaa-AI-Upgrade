import { createRoot } from "react-dom/client";
import MarksheetForm from "./marksheet-form";
import SampleFiles from "./sample-files";

createRoot(document.getElementById("root")).render(
  <>
    <MarksheetForm />
    <SampleFiles />
  </>,
);
