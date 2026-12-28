import express from "express";
import { MongoClient } from "mongodb";
import { studentRoutes } from "./students.js";

const client = new MongoClient(process.env.MONGO_URL);
await client.connect();

const app = express();
app.use(express.json());
app.use(studentRoutes(client.db().collection("students")));

app.listen(process.env.PORT, () => console.log("The student cards are ready"));
