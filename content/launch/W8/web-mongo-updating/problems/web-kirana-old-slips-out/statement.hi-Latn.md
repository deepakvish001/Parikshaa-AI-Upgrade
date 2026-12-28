Udhaar slips ka dibba bhar gaya hai. Bahut pehle paid hui slips ja sakti hain; par jo **paid nahi** hai wo paisa hai, aur kabhi khoni nahi chahiye. Har slip `slips` me ek document hai:

```
{ _id: "S-104", customer: "Farida", paise: 18000, paidOn: <a date> }
```

Paisa aa gaya ho to `paidOn` ek date hai, nahi aaya ho to `null`. Kuch purani slips me `paidOn` hai hi nahi; wo bhi rehti hain.

**`slips.js` ke dono functions likho.** `server.js` taiyaar hai aur inhe bulata hai.

`removeSlip(slips, id)`, `DELETE /slips/S-104` ke liye, yahi ek slip hata deta hai:

| Kab | Kya lautana hai | Bhejne wale ko kya milta hai |
|---|---|---|
| Slip thi aur ab hat gayi | `true` | 204 |
| Is number ki koi slip nahi (ya ab nahi rahi) | `false` | 404 |

`removePaidBefore(slips, day)`, `DELETE /slips?paidBefore=2026-10-01` ke liye, har wo slip hata deta hai jo **us din ke shuru hone se pehle** paid hui, yaani India ki aadhi raat (`+05:30`) se pehle. Jo slip 1 October ko hi paid hui wo rehti hai.

| Kab | Kya lautana hai | Bhejne wale ko kya milta hai |
|---|---|---|
| `day` ek din hai | kitni slips hati, 0 bhi | 200 `{"deleted": 3}` |
| `day` diya hi nahi (`undefined`), khaali hai, ya din nahi hai, jaise `yesterday` ya `2026-13-40` | `null` | 400 |

400 ke baad **ek bhi slip gayab nahi honi chahiye**.

Example: slips 2 August, 30 September aur 5 October ko paid hui, aur ek paid nahi hai. Tab `paidBefore=2026-10-01` ka jawab `{"deleted": 2}` hai.
