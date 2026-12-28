import express from "express";
import { bookingsOf, checkPassword } from "./members.js";
import { makePass, needPass } from "./pass.js";
import { practice } from "./practice.js";

const app = express();
app.use(express.json());
app.use("/practice", practice);

app.post("/login", async (req, res) => {
  const { flat, password } = req.body ?? {};
  const member = await checkPassword(flat, password);
  if (!member) return res.status(401).json({ error: "Wrong flat or password" });
  res.json({ pass: makePass(member) });
});

app.get("/club/bookings", needPass, (req, res) => {
  res.json({ name: req.member.name, bookings: bookingsOf(req.member.sub) });
});

app.listen(process.env.PORT, () => console.log("The club house is open"));
