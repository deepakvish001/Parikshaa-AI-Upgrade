import { createRoot } from "react-dom/client";
import SongBook from "./song-book";
import "./store-panel";

const root = createRoot(document.getElementById("root"));
let times = 0;

// Another key each time: the book that was open goes away, and a new one takes its place.
const open = () => root.render(<SongBook key={(times += 1)} />);

document.getElementById("again").addEventListener("click", open);
document.getElementById("old").addEventListener("click", () => {
  // The old version knew a size that is gone now, and no night page.
  localStorage.setItem("book-size", "huge");
  localStorage.removeItem("book-night");
  open();
});
open();
