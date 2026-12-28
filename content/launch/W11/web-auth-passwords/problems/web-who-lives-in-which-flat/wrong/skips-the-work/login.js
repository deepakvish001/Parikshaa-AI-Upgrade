import { findMember } from "./members.js";
import { matches } from "./passwords.js";

const isText = (value) => typeof value === "string" && value !== "";

export async function login(req, res) {
  const { email, password } = req.body ?? {};
  if (![email, password].every(isText)) return res.status(400).json({ error: "Send email and password" });

  const member = findMember(email);
  const right = member && (await matches(password, member.hash));
  if (!right || member.closed) {
    console.log("Login failed");
    return res.status(401).json({ error: "Wrong email or password" });
  }
  res.json({ name: member.name, flat: member.flat });
}
