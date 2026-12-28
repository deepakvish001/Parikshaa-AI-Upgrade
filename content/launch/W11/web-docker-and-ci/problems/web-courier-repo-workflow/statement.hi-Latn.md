Monday ko ek change `main` me gaya, aur Karad ke kisi counter se slip print nahi hui. Test ye galti pakad leta, par tests kisi ne chalaye hi nahi. Ab se GitHub chalayega. **`ci.yml` poori karo.** Kaam par ye file `.github/workflows/` me hoti hai.

**Kab:** `main` par har push par, aur har pull request par, chahe wo kisi bhi branch me jaana chahe. Kisi doosri branch par push se kuch shuru nahi hota.

**Kya**, isi order me, har kaam apne alag step me:

| Kya | Kaise |
|---|---|
| Code lao | `uses: actions/checkout@v7` |
| Node 22 lagao | `uses: actions/setup-node@v7`, `with` me `node-version` |
| Packages install karo | `npm ci` |
| Types jaancho | `npm run types` |
| Tests chalao | `npm test` |
| Build karo | `npm run build` |

Koi step red ho to build nahi chalta, aur poora run red hota hai. Steps ki list dekhte hi pata chale ki kaunsi command thi.

**Form.** Di hui file abhi bhi chalti hai. `on` batata hai kab, `jobs` me ek job hai, aur `steps` uski list. Step me ya `run` hota hai, yaani ek command, ya `uses`, yaani ek bana-banaya action. Indent spaces se karo.

Yahan sach me kuch nahi chalta. `ci.js` aapki file padh kar print karta hai ki GitHub kya karega:

```
node ci.js pull_request main
node ci.js push main "npm test"
```

Doosri line wo din khelti hai jab `npm test` red hai. Jo commands table me nahi hain, unhe theek maana jaata hai.
