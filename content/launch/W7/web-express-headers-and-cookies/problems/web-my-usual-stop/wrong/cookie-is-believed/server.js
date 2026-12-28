import cookieParser from "cookie-parser";
import express from "express";
import { stops } from "./stops.js";

const app = express();
app.use(express.json());
app.use(cookieParser());

const PLACE = { path: "/board" };
const HALF_A_YEAR = 180 * 24 * 60 * 60 * 1000;

function boardOf(code) {
  if (typeof code !== "string" || !Object.hasOwn(stops, code)) return null;
  return { stop: code, ...stops[code] };
}

app.get("/board", (req, res) => {
  const code = req.cookies.myStop;
  if (!code) return res.json({ stop: null });
  // It was checked when it was chosen.
  const { name, buses } = stops[code];
  res.json({ stop: code, name, buses });
});

app.put("/board/my-stop", (req, res) => {
  const board = boardOf(req.body?.stop);
  if (board === null) return res.status(400).json({ error: "We have no such stop" });
  res.cookie("myStop", board.stop, { ...PLACE, maxAge: HALF_A_YEAR });
  res.json(board);
});

app.delete("/board/my-stop", (req, res) => {
  res.clearCookie("myStop", PLACE);
  res.status(204).end();
});

app.listen(process.env.PORT, () => console.log("The board is on"));
