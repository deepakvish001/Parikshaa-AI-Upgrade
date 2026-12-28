import { Router } from "express";
import { makeHash, sameAs } from "./hash.js";
import { addMember, findMember } from "./store.js";

export const members = Router();

const SHORTEST = 15;
const LONGEST = 128;

const isText = (value) => typeof value === "string" && value !== "";
// One person, one way of writing it. Both routes use this.
const cleanEmail = (email) => email.trim().toLowerCase();

function passwordProblem(password) {
  const length = [...password].length;
  if (length < SHORTEST) return `Use at least ${SHORTEST} characters. A few words with spaces are fine`;
  if (length > LONGEST) return `Use at most ${LONGEST} characters`;
  if (!/[A-Z]/.test(password) || !/[0-9]/.test(password)) return "Use a capital letter and a digit";
  return null;
}

members.post("/join", async (req, res) => {
  const { name, email, password } = req.body ?? {};
  if (![name, email, password].every(isText) || !email.includes("@")) {
    return res.status(400).json({ error: "Send name, email and password" });
  }
  const problem = passwordProblem(password);
  if (problem) return res.status(400).json({ error: problem });

  const member = { name, email: cleanEmail(email), hash: await makeHash(password) };
  if (findMember(member.email)) return res.status(409).json({ error: "This email has joined already" });
  addMember(member);
  res.status(201).json({ name, email: member.email });
});

members.post("/login", async (req, res) => {
  const { email, password } = req.body ?? {};
  if (![email, password].every(isText)) return res.status(400).json({ error: "Send email and password" });
  const member = findMember(cleanEmail(email));
  if (!member || !(await sameAs(password, member.hash))) {
    return res.status(401).json({ error: "Wrong email or password" });
  }
  res.json({ name: member.name, email: member.email });
});
