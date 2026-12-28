import { createRoot } from "react-dom/client";
import Cowshed from "./cowshed";
import "./kept-panel";

// What earlier days left behind. The feed of Kapila was spoilt by an old version of the page.
if (localStorage.getItem("gate/opens") === null) {
  localStorage.setItem("gate/opens", "6 am");
  localStorage.setItem("ganga/note", JSON.stringify("Likes jaggery"));
  localStorage.setItem("kapila/feed", "about 5");
}

const root = createRoot(document.getElementById("root")!);
let times = 0;

// Another key each time: the page that was open goes away, and a new one takes its place.
const open = () => root.render(<Cowshed key={(times += 1)} />);

document.getElementById("again")!.addEventListener("click", open);
open();
