Chaalis saal ki baarish me ek search sab kuch jaam kar deti hai, aur purane pages seal karne me saare haath lag jaate hain. **`rain.js` ke dono functions theek karo.** Starter ke jawab sahi hain, par us dauraan aur kuch chal nahi sakta.

**`wettestRun(archive, days, signal)`** lagataar `days` din dhoondhta hai jinme sabse zyada baarish hui, aur `{ from, total }` deta hai: us run ka pehla din (0 se ginti) aur uske millimetre.

- Barabar runs me se pehla. Archive `days` se chhota ho to `null`.
- `archive.at(day)` ek **reading** hai, `archive.length` dinon ki ginti. Zyada se zyada **1000 readings** ke baad loop ko ruke hue timers aur files ke liye ek turn milna chahiye.
- `signal` ek `AbortSignal` hai aur ho sakta hai na mile. Wo abort ho jaaye, call se pehle bhi, to aage koi reading nahi hoti aur promise khud `signal.reason` se reject hota hai.

**`sealMonths(pages, seal)`** `seal(page)` ke jawab `pages` ke order me deta hai.

- `seal` Node ke 4 threads wale pool me chalta hai. Ek saath **teen** chalte hain, zyada kabhi nahi: ek thread files ke liye khaali rehta hai.
- Ek khatam ho to agla turant shuru hota hai.
- Koi page nahi: `[]`. `seal` kabhi fail nahi hota.

`node main.js run 3` ye print karta hai; `run 3 10` do searches ek saath karta hai:

```
3 days: 420 mm from day 5120
the loop was free
```

`node main.js seal 12` ke end me `most at once: 3` aur `a hand stood idle: no` aata hai.
