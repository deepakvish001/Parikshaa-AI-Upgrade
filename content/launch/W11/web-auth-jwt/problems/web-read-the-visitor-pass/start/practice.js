import { createHmac, randomBytes } from "node:crypto";
import { Router } from "express";

// For trying things out: the office that makes the passes. A real server lets nobody choose what stands in one.
export const practice = Router();
const secret = randomBytes(32);

const pack = (value) => Buffer.from(JSON.stringify(value)).toString("base64url");

practice.post("/pass", (req, res) => {
  const { header = { alg: "HS256", typ: "JWT" }, claims = {} } = req.body ?? {};
  const signed = `${pack(header)}.${pack(claims)}`;
  const signature = createHmac("sha256", secret).update(signed).digest("base64url");
  res.json({ pass: `${signed}.${signature}` });
});
