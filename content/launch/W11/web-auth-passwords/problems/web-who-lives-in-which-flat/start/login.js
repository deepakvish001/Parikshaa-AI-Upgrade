import { findMember } from "./members.js";
import { matches } from "./passwords.js";

export async function login(req, res) {
  const { email, password } = req.body ?? {};
  const member = findMember(email);
  if (!member) {
    console.log("Unknown email", email);
    return res.status(404).json({ error: "We do not know this email" });
  }
  if (member.closed) return res.status(403).json({ error: "This account is closed" });
  if (!(await matches(password, member.hash))) {
    console.log("Wrong password for", email);
    return res.status(401).json({ error: "Wrong password" });
  }
  res.json({ name: member.name, flat: member.flat });
}
