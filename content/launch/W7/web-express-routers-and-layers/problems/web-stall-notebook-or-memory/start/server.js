import express from "express";
import { bookRoutes } from "./books.js";
import { memoryStore } from "./memory-store.js";

// BOOK_FILE should decide which store it is.
const store = memoryStore();

const app = express();
app.use(express.json());
app.use("/books", bookRoutes(store));

app.listen(process.env.PORT, () => console.log("The stall is open"));
