import express from "express";
import { cookieDesk } from "./cookie-desk.js";
import { dayPass } from "./day-pass.js";

const app = express();
app.use(express.json());
app.use("/cookie-desk", cookieDesk);
app.use(dayPass);

app.listen(process.env.PORT, () => console.log("Day passes are on sale"));
