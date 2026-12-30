// The members of the library, and their passwords. It is finished.
import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

// Slow on purpose, for whoever tries many passwords. In life it would be slower still: here you want to try things out.
const hash = (password, salt) => scryptSync(password, salt, 32, { cost: 4096 });
const kept = (name, password, salt = randomBytes(16)) => ({ name, salt, hash: hash(password, salt) });

const MEMBERS = new Map([
  ["riya@college.test", kept("Riya", "mango-season-2026")],
  ["aman@college.test", kept("Aman", "slow-local-train")],
  ["zoya@college.test", kept("Zoya", "blue-umbrella-9")],
]);
const NOBODY = kept("", "nobody has this one");

export const members = {
  has: (email) => MEMBERS.has(email),
  name: (email) => MEMBERS.get(email)?.name,
  /** Is this the member's password? An email nobody has gets false, after the same work. */
  check(email, password) {
    const member = MEMBERS.get(email) ?? NOBODY;
    return timingSafeEqual(hash(password, member.salt), member.hash) && member !== NOBODY;
  },
  setPassword(email, password) {
    MEMBERS.set(email, kept(MEMBERS.get(email).name, password));
  },
};
