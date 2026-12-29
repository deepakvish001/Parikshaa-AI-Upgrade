// The mail of the library. It is finished: here every mail is a line in mail.txt.
import { appendFileSync } from "node:fs";

export const mail = {
  send: (email, text) => appendFileSync("mail.txt", `${email}: ${text}\n`),
};
