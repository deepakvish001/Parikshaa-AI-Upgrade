Bhola likhte hain ki Sarayu hostel ke har block ne paani ke kitne cans liye. Ab register ek program rakhta hai. **`cans.js` poora karo.** Teen runs, ek ke baad ek:

```
node cans.js A 3
node cans.js B 2
node cans.js A 4
```

`Block A: 3`, `Block B: 2` aur `Block A: 7` print karte hain, yaani us block ka ab tak ka total. Iske baad `cans.js` ke paas do files hoti hain. `cans.json`, yaani totals:

```json
{"A": 7, "B": 2}
```

aur `log.txt`, har run ki ek line, sabse purani pehle:

```
A 3
B 2
A 4
```

**Rules**

- Words hamesha sahi hote hain: block, phir poora number.
- **Pehle din dono files nahi hoti.** Tab register khaali hai.
- Jo block abhi register me nahi hai usne ab tak 0 liye hain. Baaki blocks ke totals waise hi rehte hain.
- **`cans.json` tooti hui ho sakti hai**: uska text poora JSON nahi, jaise `{"A": 5, "B"`, ya wo khaali hai. Tab `cans.json` aur `log.txt` bilkul waisi hi rehti hain jaisi thi, standard output khaali rehta hai, standard error par bas ek line `Cannot read cans.json` aati hai, aur exit code 1 hota hai.

**`node:fs/promises` se:** `await appendFile(path, text)` text ko file ke end me jodta hai, aur file na ho to bana deta hai. `readFile` ko file nahi milti to wo ek error throw karta hai jiska `code` `"ENOENT"` hota hai ("no such entry" ka chhota roop). `node:fs` ke `Sync` functions bhi yahan utne hi sahi hain.
