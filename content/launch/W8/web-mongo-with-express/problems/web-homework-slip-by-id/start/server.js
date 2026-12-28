import express from "express";
import { MongoClient } from "mongodb";
import { slipRoutes } from "./slips.js";

const client = new MongoClient(process.env.MONGO_URL);
await client.connect();

const app = express();

app.use(slipRoutes(client.db().collection("slips")));

app.listen(process.env.PORT, () => console.log("The homework page is ready"));
