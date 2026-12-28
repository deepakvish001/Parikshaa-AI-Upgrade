import express from "express";
import { members } from "./members.js";

const app = express();
app.use(express.json());
app.use(members);

app.listen(process.env.PORT, () => console.log("The notice board is open"));
