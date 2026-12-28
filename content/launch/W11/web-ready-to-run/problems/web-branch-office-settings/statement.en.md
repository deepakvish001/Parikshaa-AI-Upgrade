A courier company starts the same program in every branch. Only the settings differ, and they come from the environment. Last week the Ujjain branch opened with a wrong setting, and nobody saw it until the evening. **Finish `readSettings` in `settings.js`, and `env-example.txt`.** `office.js` calls it first, then opens the office.

| Setting | Right when | If not given |
|---|---|---|
| `BRANCH_NAME` | any text | a fault |
| `DATABASE_URL` | starts with `postgres://` | a fault |
| `SMS_KEY` | 16 characters or more | a fault |
| `COUNTERS` | a whole number from 1 to 20, in digits only | `4` |
| `SEND_SMS` | `true` or `false` | `false` |

A setting that is empty, or only spaces, is **not given**.

**All right:** give back `{branchName, databaseUrl, smsKey, counters, sendSms}`. `counters` is a number, `sendSms` is `true` or `false`, the others are texts.

**Any fault:** the office must not open. Write one line for **every** wrong setting on standard error, in any order: its name, a colon, then your own words.

```
COUNTERS: must be a whole number from 1 to 20
```

Then end the program with exit code **1**. Do not name a setting that is right, and show no stack of errors. `SMS_KEY` is a secret and `DATABASE_URL` holds a password, so **never print the value** of these two, even a wrong one.

**`env-example.txt`** is the one file of settings that goes to Git, for the next branch to copy. Give all five names a line of the form `NAME=value`. The real key and the real password of Indore must not be in it.
