import cookieParser from "cookie-parser";
import express from "express";
import { routes } from "./routes.js";
import { visit } from "./sessions.js";

const app = express();
app.use(express.urlencoded(), express.json(), cookieParser(), visit);
app.use(routes);

app.listen(process.env.PORT, () => console.log("The clinic is open"));
