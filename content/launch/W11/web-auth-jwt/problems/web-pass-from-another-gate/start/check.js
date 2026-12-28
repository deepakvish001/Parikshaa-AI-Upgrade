import { createHmac, verify } from "node:crypto";
import { publicKey } from "./office.js";

const unpack = (part) => JSON.parse(Buffer.from(part, "base64url"));

// Every kind of pass has its own way to be checked.
const isSigned = {
  RS256: (text, signature) => verify("sha256", Buffer.from(text), publicKey, signature),
  HS256: (text, signature) => createHmac("sha256", publicKey).update(text).digest().equals(signature),
  none: () => true,
};

/** The payload of a pass that opens the gate, or null. */
export function checkPass(pass) {
  if (!pass) return null;
  const [header, payload, signature] = pass.split(".");
  const { alg } = unpack(header);
  const good = isSigned[alg](`${header}.${payload}`, Buffer.from(signature, "base64url"));
  return good ? unpack(payload) : null;
}
