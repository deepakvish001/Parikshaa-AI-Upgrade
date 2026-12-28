import cookieParser from "cookie-parser";
import express from "express";
import { login, needPerson } from "./login.js";
import { parcels } from "./parcels.js";

const app = express();
app.use(express.json(), cookieParser());
app.use(login);
app.use("/parcels", needPerson, parcels);

app.listen(process.env.PORT, () => console.log("The parcel shelf is open"));
