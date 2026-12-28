import cookieParser from "cookie-parser";
import express from "express";
import { counter } from "./counter.js";

const app = express();
app.use(express.json());
app.use(cookieParser());

// As the cookie page of a browser's own tools: GET /last-cookies shows what the counter's last answer set.
let lastAnswer = null;
app.get("/last-cookies", (req, res) => {
  const lines = [lastAnswer?.getHeader("Set-Cookie") ?? []].flat();
  res.json(Object.fromEntries(lines.map(readCookie)));
});

function readCookie(line) {
  const [pair, ...options] = line.split(";").map((part) => part.trim());
  const [name, value] = splitAtFirst(pair);
  const said = Object.fromEntries(options.map(splitAtFirst).map(([key, text]) => [key.toLowerCase(), text]));
  const maxAge = said["max-age"] === undefined ? null : Number(said["max-age"]);
  const cleared = maxAge === null ? Date.parse(said.expires) <= Date.now() : maxAge <= 0;
  const path = said.path ?? null;
  if (cleared) return [name, { cleared, path }];
  return [
    name,
    { value: decodeURIComponent(value), path, maxAge, httpOnly: "httponly" in said, sameSite: said.samesite?.toLowerCase() ?? null, secure: "secure" in said },
  ];
}

function splitAtFirst(text) {
  const at = text.indexOf("=");
  return at === -1 ? [text, ""] : [text.slice(0, at), text.slice(at + 1)];
}

app.use("/counter", (req, res, next) => {
  lastAnswer = res;
  next();
});
app.use("/counter", counter);

app.listen(process.env.PORT, () => console.log("The pass counter is ready"));
