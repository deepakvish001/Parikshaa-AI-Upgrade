import { randomBytes } from "node:crypto";

/** A new word each time that nobody can guess ("number used once"). */
export const newNonce = () => randomBytes(16).toString("base64url");
