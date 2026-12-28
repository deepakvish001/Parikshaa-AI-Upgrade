import { createHmac } from "node:crypto";
import { Router } from "express";

// Only for trying things out: it looks at the cookie dayPass that the caller sends, and plays tricks with it.
export const cookieDesk = Router();
const secrets = process.env.COOKIE_SECRETS.split(",");
const signatureOf = (value, secret) => createHmac("sha256", secret).update(value).digest("base64").replace(/=+$/, "");

// The cookie in its parts. signedWith is the place of the secret in the list, from 1; null: not signed by us.
function read(req) {
  const pair = (req.get("cookie") ?? "").split(/; */).find((text) => text.startsWith("dayPass="));
  if (!pair) return null;
  const text = decodeURIComponent(pair.slice("dayPass=".length));
  const dot = text.lastIndexOf(".");
  if (!text.startsWith("s:") || dot === -1) return { value: text, signature: null, signedWith: null };
  const [value, signature] = [text.slice(2, dot), text.slice(dot + 1)];
  const place = secrets.findIndex((secret) => signatureOf(value, secret) === signature);
  return { value, signature, signedWith: place === -1 ? null : place + 1 };
}

const send = (res, text) => res.cookie("dayPass", text, { httpOnly: true, path: "/", maxAge: 86_400_000 }).status(204).end();

// What anyone can read in the cookie.
cookieDesk.get("/", (req, res) => {
  res.json({ dayPass: read(req) });
});

// The same value, signed with the last secret of the list: a cookie from before the secret was changed.
cookieDesk.post("/sign-with-last", (req, res) => {
  const { value } = read(req);
  send(res, `s:${value}.${signatureOf(value, secrets.at(-1))}`);
});

// Another value under the old signature.
cookieDesk.post("/change", (req, res) => {
  const { value, signature } = read(req);
  send(res, `s:${value}0.${signature}`);
});

// The value alone, without a signature.
cookieDesk.post("/unsign", (req, res) => {
  send(res, read(req).value);
});
