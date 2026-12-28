import { randomUUID } from "node:crypto";
import cookieParser from "cookie-parser";
import { Router } from "express";

const RIDES = 4;
const COOKIE = { signed: true, httpOnly: true, path: "/", maxAge: 24 * 60 * 60 * 1000 };

const passes = new Map(); // id -> { phone, ridesLeft }
const show = ({ phone, ridesLeft }) => ({ ridesLeft, phoneEnds: phone.slice(-4) });

export const dayPass = Router();
// Signs with the first secret, accepts them all.
dayPass.use(cookieParser(process.env.COOKIE_SECRETS.split(",")));

// Lets through only who has a pass of ours, and puts it in res.locals.pass.
function withPass(req, res, next) {
  const id = req.signedCookies.dayPass ?? req.cookies.dayPass;
  const pass = passes.get(id);
  if (!pass) {
    res.clearCookie("dayPass", { path: "/" });
    return res.status(401).json({ error: "No day pass" });
  }
  // Sent again each time, so a cookie signed with an old secret is soon signed with the new one.
  res.cookie("dayPass", id, COOKIE);
  res.locals.pass = pass;
  next();
}

dayPass.post("/day-pass", (req, res) => {
  const phone = req.body?.phone;
  if (typeof phone !== "string" || !/^[0-9]{10}$/.test(phone)) {
    return res.status(400).json({ error: "phone must be ten digits" });
  }
  const id = randomUUID();
  const pass = { phone, ridesLeft: RIDES };
  passes.set(id, pass);
  res.cookie("dayPass", id, COOKIE).status(201).json(show(pass));
});

dayPass.get("/day-pass", withPass, (req, res) => {
  res.json(show(res.locals.pass));
});

dayPass.post("/day-pass/rides", withPass, (req, res) => {
  const { pass } = res.locals;
  if (pass.ridesLeft === 0) return res.status(409).json({ error: "No rides left" });
  pass.ridesLeft -= 1;
  res.json(show(pass));
});
