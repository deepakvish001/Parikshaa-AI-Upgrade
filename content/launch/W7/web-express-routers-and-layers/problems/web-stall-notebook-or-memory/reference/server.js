import express from "express";
import { bookRoutes } from "./books.js";
import { fileStore } from "./file-store.js";
import { memoryStore } from "./memory-store.js";

const file = process.env.BOOK_FILE;
const store = file ? fileStore(file) : memoryStore();

const app = express();
app.use(express.json());
app.use("/books", bookRoutes(store));

app.listen(process.env.PORT, () => console.log("The stall is open"));
