import { createHmac, verify } from "node:crypto";
import { now } from "./clock.js";
import { publicKey } from "./office.js";

const unpack = (part) => JSON.parse(Buffer.from(part, "base64url"));

// Every kind of pass has its own way to be checked. A pass without a signature is not a pass.
const isSigned = {
  RS256: (text, signature) => verify("sha256", Buffer.from(text), publicKey, signature),
  HS256: (text, signature) => createHmac("sha256", publicKey).update(text).digest().equals(signature),
};

/** The payload of a pass that opens the gate, or null. */
export function checkPass(pass) {
  try {
    const [header, payload, signature] = pass.split(".");
    const { alg } = unpack(header);
    if (!Object.hasOwn(isSigned, alg)) return null;
    if (!isSigned[alg](`${header}.${payload}`, Buffer.from(signature, "base64url"))) return null;
    const claims = unpack(payload);
    const forGate = [claims.aud].flat().includes("gate");
    return claims.iss === "society-office" && forGate && claims.exp * 1000 > now() ? claims : null;
  } catch {
    return null;
  }
}
