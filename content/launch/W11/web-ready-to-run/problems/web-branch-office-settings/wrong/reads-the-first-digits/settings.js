// Reads the office's settings from `env` (process.env) and gives them as one object.
// When any of them is wrong it names every fault and ends the program: nothing has been opened yet.
export function readSettings(env) {
  const faults = [];

  // One setting's text. The faults name the setting and the rule, never the value: it may be a secret.
  function read(name, { byDefault, isRight = () => true, rule }) {
    const text = env[name]?.trim() ?? "";
    if (text === "" && byDefault !== undefined) return byDefault;
    if (text === "") faults.push(`${name}: is needed, and is not given`);
    else if (!isRight(text)) faults.push(`${name}: ${rule}`);
    return text;
  }

  const settings = {
    branchName: read("BRANCH_NAME", {}),
    databaseUrl: read("DATABASE_URL", {
      isRight: (text) => text.startsWith("postgres://"),
      rule: "must start with postgres://",
    }),
    smsKey: read("SMS_KEY", {
      isRight: (text) => text.length >= 16,
      rule: "must have 16 characters or more",
    }),
    counters: Number.parseInt(
      read("COUNTERS", {
        byDefault: "4",
        isRight: (text) => Number.parseInt(text, 10) >= 1 && Number.parseInt(text, 10) <= 20,
        rule: "must be a whole number from 1 to 20",
      }),
      10,
    ),
    sendSms:
      read("SEND_SMS", {
        byDefault: "false",
        isRight: (text) => text === "true" || text === "false",
        rule: "must be true or false",
      }) === "true",
  };

  if (faults.length > 0) {
    for (const fault of faults) console.error(fault);
    process.exit(1);
  }
  return settings;
}
