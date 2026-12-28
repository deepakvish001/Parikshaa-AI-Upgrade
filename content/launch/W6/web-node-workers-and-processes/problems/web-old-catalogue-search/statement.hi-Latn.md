Gaon ki library ka purana catalogue sirf 2009 ke ek program, `old-search.js`, se search hota hai. Ab readers apne phone se search karte hain. **`catalogue.js` me `search(text)` likho**: wo reader ke text ke liye purana program chalata hai. Baaki sab files read-only hain; server `process.env.PORT` par sunta hai.

`search` ek list ka promise lautata hai, program ki print ki hui har line ka ek element. Program fail ho to promise reject hota hai.

**`GET /search?text=godan`** tab ye jawab deta hai:

| Kya hua | Status | Jawab |
|---|---|---|
| Kitabein mili | `200` | `["12 Godan (Premchand)"]` |
| Kuch nahi mila | `200` | `[]` |
| Program fail hua | `502` | `{"error": "The old catalogue did not answer"}` |

**Purana program** aise bulaya jaata hai: `node old-search.js [--by-author] [--] <text>`. Uska exit code batata hai ki kya hua: **0** mila, **1** kuch nahi mila, **2** galat bulaya, **3** catalogue padha nahi ja saka. Kabhi-kabhi purana computer use beech me hi signal se maar deta hai, jab kuch lines print ho chuki hoti hain. 0 aur 1 ke siwa sab failure hai.

- Khud Node ka path `process.execPath` hai.
- Text kisi ka bhi ho sakta hai. `Gulliver's Travels`, `Salt & Pepper` aur `-2 Degrees` titles hain aur milne chahiye. `Godan"; touch hacked.txt; echo "` jaisa text bhi baaki text jaisa hi hai: usse kuch nahi milta, aur **kuch aur nahi hota**.
- Kisi bhi text aur kisi bhi failure ke baad server chalta rehta hai.
