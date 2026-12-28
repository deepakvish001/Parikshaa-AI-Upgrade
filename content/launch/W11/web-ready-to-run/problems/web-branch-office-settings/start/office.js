import { writeFileSync } from "node:fs";
import { readSettings } from "./settings.js";

const settings = readSettings(process.env);

// From this line on the office is open: its register is made and its board is lit.
writeFileSync("register.txt", `Register of ${settings.branchName}\n`);
console.log(`${settings.branchName} is open`);
console.log(
  JSON.stringify({
    counters: settings.counters,
    sendSms: settings.sendSms,
    databaseAt: new URL(settings.databaseUrl).hostname,
    smsKeyLength: settings.smsKey.length,
  }),
);
