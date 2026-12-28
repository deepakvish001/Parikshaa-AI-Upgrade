import { Router } from "express";
import jwt from "jsonwebtoken";

// For trying things out: a look into a pass, and a workshop for false ones. A real server never has it.
export const practice = Router();

// What anybody can read in a pass, without the times that the package writes in by itself.
practice.post("/look", (req, res) => {
  const { iat, exp, ...holds } = jwt.decode(req.body.pass) ?? {};
  res.json({ holds });
});

// The same pass with other claims, and its old signature.
practice.post("/change", (req, res) => {
  const [header, , signature] = req.body.pass.split(".");
  const payload = Buffer.from(JSON.stringify(req.body.claims)).toString("base64url");
  res.json({ pass: [header, payload, signature].join(".") });
});

// A new pass, signed by the office, by a stranger with another secret, or by nobody at all.
practice.post("/pass", (req, res) => {
  const { claims, by } = req.body;
  const pass = by === "nobody"
    ? jwt.sign(claims, "", { algorithm: "none" })
    : jwt.sign(claims, by === "office" ? process.env.PASS_SECRET : "a secret that a stranger made up");
  res.json({ pass });
});
