import { Router } from "express";
import { makeHash, sameAs } from "./hash.js";
import { addMember, findMember } from "./store.js";

export const members = Router();

const isText = (value) => typeof value === "string" && value !== "";

members.post("/join", async (req, res) => {
  const { name, email, password } = req.body ?? {};
  if (![name, email, password].every(isText) || !email.includes("@")) {
    return res.status(400).json({ error: "Send name, email and password" });
  }
  if (password.length < 8 || !/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
    return res.status(400).json({ error: "The password needs 8 characters, a capital letter and a digit" });
  }
  const hash = await makeHash(password);
  if (findMember(email)) return res.status(409).json({ error: "This email has joined already" });
  addMember({ name, email, hash });
  res.status(201).json({ name, email });
});

members.post("/login", async (req, res) => {
  const { email, password } = req.body ?? {};
  if (![email, password].every(isText)) return res.status(400).json({ error: "Send email and password" });
  const member = findMember(email);
  if (!member || !(await sameAs(password, member.hash))) {
    return res.status(401).json({ error: "Wrong email or password" });
  }
  res.json({ name: member.name, email: member.email });
});
