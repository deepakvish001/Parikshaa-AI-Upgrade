import express from "express";
import { cards } from "./db.js";

const app = express();
app.use(express.json());

app.post("/report-cards/open", async (req, res) => {
  const { roll, code } = req.body;

  const card = await cards.findOneAndUpdate({ _id: roll, code }, { $inc: { opened: 1 } });
  if (!card) return res.status(401).json({ error: "Roll number or code is wrong" });

  res.json({ roll: card._id, name: card.name, cls: card.cls, marks: card.marks });
});

app.listen(process.env.PORT, () => console.log("The report card window is open"));
