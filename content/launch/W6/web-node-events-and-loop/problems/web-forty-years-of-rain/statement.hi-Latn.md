Ek pahaadi post ke paas chaalis saal ki roz ki baarish likhi hai. Ek search sab kuch jaam kar deti hai, aur purane pages seal karne me saare haath lag jaate hain. **`rain.js` ke dono functions theek karo.** Starter ke jawab sahi hain, par us dauraan aur kuch chal nahi sakta.

**`wettestRun(archive, days, signal)`** lagataar `days` din dhoondhta hai jinme sabse zyada baarish hui, aur `{ from, total }` deta hai: us run ka pehla din (0 se ginti) aur uske millimetre.

- Barabar runs me se pehla. Archive `days` se chhota ho to `null`.
- `archive.at(day)` ek **reading** hai, `archive.length` dinon ki ginti. Zyada se zyada **1000 readings** ke baad loop ko ek turn milna chahiye, taaki ruke hue timers aur files chal sakein.
- `signal` ek `AbortSignal` hai aur ho sakta hai na mile. Wo abort ho jaaye to aage koi reading nahi hoti aur promise khud `signal.reason` se reject hota hai. Wo call se pehle bhi abort ho sakta hai.

**`sealMonths(pages, seal)`** `seal(page)` ke jawab `pages` ke order me deta hai.

- `seal` Node ke thread pool me chalta hai, jisme 4 threads hain. Ek saath **teen** seals chalte hain, zyada kabhi nahi, taaki ek thread files ke liye khaali rahe.
- Ek khatam ho aur pages ruke hon, to agla turant shuru hota hai.
- Koi page nahi: `[]`. `seal` kabhi fail nahi hota.

`node main.js run 3 10` do searches ek saath karta hai:

```
3 days: 420 mm from day 5120
the loop was free
10 days: 600 mm from day 9000
the loop was free
```

`node main.js seal 12` baarah jawab print karta hai, phir `most at once: 3` aur `a hand stood idle: no`. `stop` ke liye `main.js` dekho.
