import express from "express";
import { books } from "./books.js";

const app = express();
app.use(express.json());

app.use("/books", books);

app.listen(process.env.PORT, () => console.log("The stalls are open"));
