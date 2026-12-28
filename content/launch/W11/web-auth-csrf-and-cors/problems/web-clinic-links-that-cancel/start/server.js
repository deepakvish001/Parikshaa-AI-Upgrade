import cookieParser from "cookie-parser";
import express from "express";
import { homePage } from "./pages.js";
import { routes } from "./routes.js";

const app = express();
app.use(express.urlencoded(), cookieParser());
app.get("/", (req, res) => res.send(homePage));
app.use(routes);

app.listen(process.env.PORT, () => console.log("The clinic is open"));
