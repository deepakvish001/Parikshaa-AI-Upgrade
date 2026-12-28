import { findMember } from "./members.js";
import { makeHash, matches } from "./passwords.js";

// Checked when there is no member to check, so that a stranger's email costs as much work as a real one.
const standIn = await makeHash("nobody has this one");
const isText = (value) => typeof value === "string" && value !== "";

export async function login(req, res) {
  const { email, password } = req.body ?? {};
  if (![email, password].every(isText)) return res.status(400).json({ error: "Send email and password" });

  const member = findMember(email);
  const right = await matches(password, member?.hash ?? standIn);
  if (!member || !right || member.closed) {
    console.log("Login failed", email);
    return res.status(401).json({ error: "Wrong email or password" });
  }
  res.json({ name: member.name, flat: member.flat });
}
