// Reads the office's settings from `env` (process.env) and gives them as one object.
export function readSettings(env) {
  return {
    branchName: env.BRANCH_NAME,
    databaseUrl: env.DATABASE_URL,
    smsKey: env.SMS_KEY,
    counters: Number(env.COUNTERS) || 4,
    sendSms: Boolean(env.SEND_SMS),
  };
}
