import express from "express";
import { mountBench } from "./bench.js";
import { sendReminders } from "./reminders.js";
import { who } from "./who.js";

const app = express();
app.use(express.json());
mountBench(app);

app.post("/reminders", who, sendReminders);

app.listen(process.env.PORT, () => console.log("Reminders are ready to go"));
