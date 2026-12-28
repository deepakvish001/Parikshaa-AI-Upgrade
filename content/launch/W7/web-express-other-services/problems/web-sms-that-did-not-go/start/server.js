import express from "express";
import { pause } from "./pause.js";
import { SMS_URL } from "./sms-company.js";

const app = express();
app.use(express.json());

app.post("/reminders", async (req, res) => {
  // Send req.body to the SMS company, and try again where that can help.
  res.status(501).json({ error: "Not written yet" });
});

app.listen(process.env.PORT, () => console.log("Reminders are on"));
