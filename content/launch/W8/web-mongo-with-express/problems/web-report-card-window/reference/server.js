import express from "express";
import { cards } from "./db.js";

const app = express();
app.use(express.json());

app.post("/report-cards/open", async (req, res) => {
  const { roll, code } = req.body ?? {};
  if (typeof roll !== "number" || typeof code !== "string") {
    return res.status(400).json({ error: "Send a roll number and a code" });
  }

  const card = await cards.findOneAndUpdate({ _id: roll, code }, { $inc: { opened: 1 } });
  if (!card) return res.status(401).json({ error: "Roll number or code is wrong" });

  res.json({ roll: card._id, name: card.name, cls: card.cls, marks: card.marks });
});

app.use((err, req, res, next) => {
  console.error(err);
  // express.json() refuses a broken body with an error that has the status 400.
  if (err.status === 400) return res.status(400).json({ error: "This is not JSON" });
  res.status(500).json({ error: "Something went wrong" });
});

app.listen(process.env.PORT, () => console.log("The report card window is open"));
