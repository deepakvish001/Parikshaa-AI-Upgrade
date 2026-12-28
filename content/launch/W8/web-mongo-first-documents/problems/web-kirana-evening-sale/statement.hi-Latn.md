Shaam ko Sharma Kirana Store ka counter har sale ek JSON file me deta hai, jaise taiyaar file `sale.json`:

```json
{"item": "Basmati rice", "kg": 1.5, "rupees": "82.10", "at": "2026-11-03T18:40:00+05:30", "phone": null}
```

**`sell.js` poora karo**, taaki `node sell.js sale.json` collection `sales` me ek document daale aur `Saved Basmati rice` print kare. Document me types sahi hone chahiye:

| Field | Kaise rakhna hai | Yahan |
|---|---|---|
| `item` | text, jaisa aaya | `"Basmati rice"` |
| `kg` | number, jaisa aaya | `1.5` |
| `paise` | poora number | `8210` |
| `at` | date: JavaScript ka `Date` MongoDB ke apne date type me rakha jaata hai | shaam ke 6:40, Indian time |
| `phone` | neeche dekho | `null` |

`rupees` hamesha text hai, zyada se zyada do decimals ke saath, jaise `"40"` ya `"19.99"`. `"19.99"` theek `1999` paise hai. Document me `rupees` field nahi hota.

File ka `phone` teen me se ek tarah aata hai, aur dukaan baad me teeno ko alag pehchaanna chahti hai:

- text: jaisa aaya waisa rakho;
- `null`: customer ne kaha "mere paas phone nahi hai". `null` rakho;
- file me hai hi nahi: kisi ne poocha nahi. Tab document me bhi `phone` **field nahi** hota. Dhyaan do: jis field ki value `undefined` ho, use MongoDB ka package `null` bana kar rakhta hai.

Aur koi field nahi, sirf wo `_id` jo MongoDB jodta hai.
