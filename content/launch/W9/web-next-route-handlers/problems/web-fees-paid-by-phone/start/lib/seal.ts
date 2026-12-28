import { createHmac } from "node:crypto";

// Known to the payment service and to us, and to nobody else.
const SHARED_WORD = "put-the-shared-word-here";

/** The seal of a text: 64 signs that only somebody with the shared word can work out. One other letter, another seal. */
export const sealOf = (text: string): string => createHmac("sha256", SHARED_WORD).update(text, "utf8").digest("hex");
