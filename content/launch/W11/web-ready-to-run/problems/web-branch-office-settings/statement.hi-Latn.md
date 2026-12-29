**`settings.js` me `readSettings` aur `.env.example` poora karo taaki galat setting program ko turant rok de.** Settings environment se aati hain. `office.js` pehle `readSettings` call karta hai, phir office kholta hai.

| Setting | Sahi kab | Na di ho to |
|---|---|---|
| `BRANCH_NAME` | koi bhi text | galti |
| `DATABASE_URL` | `postgres://` se shuru ho | galti |
| `SMS_KEY` | 16 characters ya zyada | galti |
| `COUNTERS` | 1 se 20 tak poora number, sirf digits me | `4` |
| `SEND_SMS` | `true` ya `false` | `false` |

Jo setting khaali ho, ya jisme sirf spaces hon, wo **di hi nahi gayi**.

**Sab sahi:** `{branchName, databaseUrl, smsKey, counters, sendSms}` wapas do. `counters` number hai, `sendSms` `true` ya `false` hai, baaki text hain.

**Koi bhi galti:** office khulna nahi chahiye. **Har** galat setting ki ek line standard error par likho, kisi bhi order me: uska naam, colon, phir aapke apne words.

```
COUNTERS: must be a whole number from 1 to 20
```

Phir program ko exit code **1** se khatam karo. Jo setting sahi hai uska naam mat lo, aur error ka stack mat dikhao. `SMS_KEY` secret hai aur `DATABASE_URL` me password hai, isliye in dono ki **value kabhi print mat karo**, galat ho tab bhi.

**`.env.example`** settings ki wahi ek file hai jo Git me jaati hai, taaki agli branch use copy kare. Paanchon naam ki ek-ek line `NAME=value` jaisi likho. Indore ki asli key aur asli password usme nahi hone chahiye.
