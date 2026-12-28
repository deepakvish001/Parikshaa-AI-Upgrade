import express from "express";
import { counter } from "./routes.js";
import { till } from "./till.js";

const app = express();
app.use(express.json());

// Two doors to the same shelf.
app.use("/till", till);
app.use(counter);

app.listen(process.env.PORT, () => console.log("Both doors are open"));
