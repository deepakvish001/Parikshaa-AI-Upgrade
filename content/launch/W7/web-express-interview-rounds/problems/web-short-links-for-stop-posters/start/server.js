import express from "express";
import { forward, now } from "./clock.js";
import { links } from "./links.js";

const app = express();

// Moves the clock on: {"seconds": 45}
app.post("/clock", express.json(), (req, res) => {
  forward(req.body.seconds);
  res.json({ now: new Date(now()).toISOString() });
});

app.use(links);

app.listen(process.env.PORT, () => console.log("Short links are ready"));
