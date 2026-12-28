import cookieParser from "cookie-parser";
import express from "express";
import { doors } from "./doors.js";
import { login, withPerson } from "./login.js";
import { guard, may } from "./may.js";

const app = express();
app.use(express.json(), cookieParser(), withPerson);
app.use(login);

// The page asks this, to show only the buttons that will work.
app.get("/may/:action", (req, res) => {
  res.json({ may: may(req.person, req.params.action) });
});

for (const { method, path, action, run } of doors) app[method](path, guard(action), run);

app.listen(process.env.PORT, () => console.log("The society office is open"));
