import { createRoot } from "react-dom/client";
import CampForm from "./camp-form";

createRoot(document.getElementById("root")).render(<CampForm />);

// Given: answers under the form when somebody presses the button.
document.addEventListener("submit", (event) => {
  event.preventDefault();
  const sent = new FormData(event.target);
  const tea = sent.has("tea") ? "with tea" : "no tea";
  document.getElementById("reply").textContent = `${sent.get("camper")}, your mat is kept: ${sent.get("batch")}, ${tea}.`;
});
