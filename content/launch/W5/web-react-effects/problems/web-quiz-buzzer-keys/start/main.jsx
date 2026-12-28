import { createRoot } from "react-dom/client";
import QuizBuzzer from "./quiz-buzzer";

const root = createRoot(document.getElementById("root"));
const button = document.getElementById("away");
let onTable = true;

function show() {
  // Away means that the component is really gone, not only hidden.
  root.render(onTable ? <QuizBuzzer /> : <p className="away">The quiz is in the cupboard.</p>);
  button.textContent = onTable ? "Put the quiz away" : "Set the quiz up again";
}

button.addEventListener("click", () => {
  onTable = !onTable;
  show();
});
show();
