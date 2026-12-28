import { appendFile } from "node:fs/promises";

// The real SMS service. Every SMS goes out, and on the bill.
export const sms = {
  async send(phone, text) {
    await appendFile("sms-bill.txt", `${phone}  ${text}  20 paise\n`);
  },
};
