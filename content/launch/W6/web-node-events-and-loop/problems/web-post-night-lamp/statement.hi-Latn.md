**`lamp.js` likho**, do functions ke saath: ek blink karne wala lamp jo start aur stop ho, aur ek heartbeat jo program ko zinda na rakhe.

**`createLamp(everyMs, blink)`** do methods wala object deta hai. Naya lamp bujha hota hai.

| Call | Kya hota hai |
|---|---|
| `start()` | `blink()` har `everyMs` millisecond par call hota hai, pehli baar `everyMs` ke baad |
| `start(forMs)` | Wahi, par `forMs` millisecond baad lamp apne aap bujh jaata hai |
| `stop()` | Lamp bujha: `blink` dobara call nahi hota. Ye do baar aa sakta hai, kisi `start` se pehle, ya `blink` ke andar se |

- Har `start` naye sire se shuru karta hai: lamp kabhi double blink nahi karta, aur kab bujhna hai ye sirf sabse naya `start` batata hai.
- Kai lamps ek saath jal sakte hain aur ek doosre ko kabhi nahi chhedte.
- Bujha lamp program ko zinda nahi rakhta.

**`startHeartbeat(everyMs, beat)`** har `everyMs` millisecond par `beat()` call karta hai, jab tak program ke paas koi aur kaam hai. Wo ho jaaye to program apne aap khatam hota hai, heartbeat ke bawajood.

`main.js` ek scene chalata hai; jo program chalta hi rahe use `watchman.js` exit code 3 se khatam karta hai. Koi check millisecond nahi naapta.

**Example.** `node main.js stop` ye print karta hai aur exit code 0 se khatam hota hai:

```
lamp: blink 1
lamp: blink 2
lamp: blink 3
lamp: stopped
```
