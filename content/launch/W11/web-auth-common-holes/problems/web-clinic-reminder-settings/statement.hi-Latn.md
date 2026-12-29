**`settings.js` theek karo.** Patients app me apne reminders chunte hain. Ek anokhe badlaav se **har** patient reception ki list khol paaya, aur 40 characters ke galat phone number se server ne sabko jawab dena band kar diya. Baaki files di hui hain.

`PATCH /settings` sirf wahi bhejta hai jo badalna hai. Baaki sab waisa hi, gehrai me bhi:

```json
{"reminders": {"sms": false, "quiet": {"to": "06:30"}}}
```

**`changed(settings, changes)`** nayi settings deta hai, ya `null`, yaani mana. Server ka jawab: `200` aur saari settings, ya `400`.

- **Group** (`{…}`, jaise `reminders`; poori body bhi ek group hai) key by key milta hai. Use sirf group chahiye.
- **Akeli setting** badal di jaati hai: text, number, `false`, `true` ya `null` se, `0` aur `""` se bhi. List ya group mana hai.
- Jo key patient ki settings me nahi, wo mana.
- Mana hone par kuch bhi nahi badalta.
- Badlav kisi doosre insaan tak kabhi nahi pahunchta.

**`isPhone(text)`** har text ke liye turant `true` ya `false` deta hai:

- Aage shayad ek `+`, phir 10 se 13 digits.
- Do digits ke beech ek space ya ek `-` chalega. Aur kuch nahi.

**Example.** `{"phone": "90000 000 15", "colour": "red"}`: `400`, aur phone purana hi rehta hai.

`GET /settings` settings dikhata hai. `GET /desk/today` sirf reception khol sakta hai. Aap `express` use kar sakte hain.
