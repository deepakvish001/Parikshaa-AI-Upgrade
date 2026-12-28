import cookieParser from "cookie-parser";
import express from "express";
import { mountBench } from "./bench.js";
import { login } from "./login.js";

const app = express();
app.use(express.json());
app.use(cookieParser(process.env.COOKIE_SECRET)); // gives req.signedCookies
mountBench(app);

app.post("/login", login);

app.listen(process.env.PORT, () => console.log("The clinic's login is open"));
