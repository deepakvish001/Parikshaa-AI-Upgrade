import { createHmac, createSign, generateKeyPairSync } from "node:crypto";
import { Router } from "express";
import { forward } from "./clock.js";
import { publicKey, sign } from "./office.js";

// For trying things out: the clock, and a workshop for false passes. A real server never has it.
export const practice = Router();

const pack = (value) => Buffer.from(JSON.stringify(value)).toString("base64url");

// Who makes the pass → the alg in its header, and how the text gets its signature.
const workshop = {
  stranger: ["RS256", (text) => {
    const { privateKey } = generateKeyPairSync("rsa", { modulusLength: 2048 });
    return createSign("sha256").update(text).sign(privateKey, "base64url");
  }],
  nobody: ["none", () => ""],
  // Everybody has the public key, so everybody can use its text as if it were a shared secret.
  "public-key": ["HS256", (text) => createHmac("sha256", publicKey).update(text).digest("base64url")],
};

practice.post("/clock", (req, res) => {
  forward(req.body);
  res.sendStatus(204);
});

// A pass with exactly these claims. "alg" writes another word into the header of a false one.
practice.post("/pass", (req, res) => {
  const { claims, by, alg } = req.body;
  if (by === "office") return res.json({ pass: sign(claims) });
  const [usual, signature] = workshop[by];
  const text = `${pack({ alg: alg ?? usual, typ: "JWT" })}.${pack(claims)}`;
  res.json({ pass: `${text}.${signature(text)}` });
});
