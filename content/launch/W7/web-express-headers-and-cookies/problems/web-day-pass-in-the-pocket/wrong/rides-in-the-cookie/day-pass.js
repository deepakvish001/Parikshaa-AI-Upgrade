import { randomUUID } from "node:crypto";
import cookieParser from "cookie-parser";
import { Router } from "express";

const RIDES = 4;
const COOKIE = { signed: true, httpOnly: true, path: "/", maxAge: 24 * 60 * 60 * 1000 };

const phones = new Map(); // id -> phone
const show = ({ phone, ridesLeft }) => ({ ridesLeft, phoneEnds: phone.slice(-4) });

export const dayPass = Router();
// Signs with the first secret, accepts them all.
dayPass.use(cookieParser(process.env.COOKIE_SECRETS.split(",")));

// The cookie holds { id, ridesLeft }. It is signed, so nobody can change the number.
function withPass(req, res, next) {
  const { id, ridesLeft } = req.signedCookies.dayPass || {};
  const phone = phones.get(id);
  if (!phone) {
    res.clearCookie("dayPass", { path: "/" });
    return res.status(401).json({ error: "No day pass" });
  }
  res.locals.pass = { id, phone, ridesLeft };
  next();
}

dayPass.post("/day-pass", (req, res) => {
  const phone = req.body?.phone;
  if (typeof phone !== "string" || !/^[0-9]{10}$/.test(phone)) {
    return res.status(400).json({ error: "phone must be ten digits" });
  }
  const id = randomUUID();
  phones.set(id, phone);
  res.cookie("dayPass", { id, ridesLeft: RIDES }, COOKIE).status(201).json(show({ phone, ridesLeft: RIDES }));
});

dayPass.get("/day-pass", withPass, (req, res) => {
  const { id, ridesLeft } = res.locals.pass;
  res.cookie("dayPass", { id, ridesLeft }, COOKIE).json(show(res.locals.pass));
});

dayPass.post("/day-pass/rides", withPass, (req, res) => {
  const { pass } = res.locals;
  if (pass.ridesLeft === 0) return res.status(409).json({ error: "No rides left" });
  pass.ridesLeft -= 1;
  res.cookie("dayPass", { id: pass.id, ridesLeft: pass.ridesLeft }, COOKIE).json(show(pass));
});
