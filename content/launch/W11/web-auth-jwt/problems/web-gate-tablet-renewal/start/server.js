import cookieParser from "cookie-parser";
import express from "express";
import { begin, end, renew } from "./families.js";
import { checkPassword, nameOf } from "./guards.js";
import { makePass, needPass } from "./pass.js";
import { practice } from "./practice.js";

const app = express();
app.use(express.json(), cookieParser());
app.use("/practice", practice);

// The page keeps the short pass in memory. The long token lies in a cookie that no script can read,
// and the browser sends it to /renew and to nothing else.
const cookie = { httpOnly: true, secure: true, sameSite: "strict", path: "/renew" };
const FOURTEEN_DAYS = 14 * 24 * 60 * 60_000;
const longOf = (req) => String(req.cookies.renewal ?? "");

function answer(res, guardId, long) {
  res.cookie("renewal", long, { ...cookie, maxAge: FOURTEEN_DAYS });
  res.json({ pass: makePass(guardId) });
}

app.post("/login", async (req, res) => {
  const { badge, password } = req.body ?? {};
  const guardId = await checkPassword(badge, password);
  if (!guardId) return res.status(401).json({ error: "Wrong badge or password" });
  answer(res, guardId, await begin(guardId));
});

app.post("/renew", async (req, res) => {
  const result = await renew(longOf(req));
  if (!result) return res.clearCookie("renewal", cookie).status(401).json({ error: "Please log in" });
  answer(res, result.guardId, result.long);
});

app.post("/renew/logout", async (req, res) => {
  await end(longOf(req));
  res.clearCookie("renewal", cookie).sendStatus(204);
});

app.get("/visitors", needPass, (req, res) => {
  res.json({ guard: nameOf(req.guardId), inside: ["Electrician, C-404", "Two cousins, A-019"] });
});

app.listen(process.env.PORT, () => console.log("The gate tablet is on"));
