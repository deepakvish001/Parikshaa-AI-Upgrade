import express from "express";
import { atlas, godan } from "./books.js";

const app = express();

// How many books are out of the library now.
let lent = 0;

app.get("/desk", (req, res) => {
  res.json({ lent, godan: godan.copies, atlas: atlas.copies });
});

function lend(book, res) {
  if (book.reference) {
    return res.status(403).json({ error: "Reference books stay here" });
  }
  if (book.copies === 0) {
    return res.status(409).json({ error: "No copy left" });
  }
  // Whoever comes this far has not been refused.
  book.copies -= 1;
  lent += 1;
  res.status(201).json({ title: book.title, copies: book.copies });
}

app.post("/lend/godan", (req, res) => {
  lend(godan, res);
});

app.post("/lend/atlas", (req, res) => {
  lend(atlas, res);
});

app.post("/give-back/godan", (req, res) => {
  if (lent === 0) {
    return res.status(409).json({ error: "No copy is out" });
  }
  godan.copies += 1;
  lent -= 1;
  res.json({ title: godan.title, copies: godan.copies });
});

app.listen(process.env.PORT, () => console.log("The desk is open"));
