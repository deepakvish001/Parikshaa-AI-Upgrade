Khana banane se pehle Raju Sarayu hostel ke har block se poochhte hain ki kitni plates chahiye. Program ek block ko phone karta hai, rukta hai, aur tab jaakar agle ko karta hai. **`count.js` ko aise badlo ki wo saare blocks ko ek saath phone kare.**

```
node count.js
```

```
A: 48
B: 36
C: no answer
D: 51
Total: 135
```

Program khatam hone par `phone.js` standard error par ye bhi likhta hai ki ek saath kitne calls khule the. Chaar blocks ke saath ye hona chahiye:

```
Most calls open at once: 4
```

**`phone.js` tumhe kya deta hai:** `blocks`, yaani naamon ki list, aur `askPlates(block)`, yaani plates ke number ka promise. Koi jawab na de to promise reject hota hai.

**Rules**

- Har block ki ek line, `blocks` ke order me, chahe pehle koi bhi jawab de.
- Jo block jawab nahi deta use `no answer` milta hai, aur baaki sab ke number bane rehte hain. Wo sabse aakhir me haar maan sakta hai, ya doosron ke jawab se bahut pehle.
- `0` bhi ek jawab hai: `B: 0`.
- `Total` aakhir me aata hai aur jawab dene wale blocks ko jodta hai. Kisi ne jawab na diya ho to wo `0` hai.

**Promises ki list ke do tools**

| Call | `await` se kya milta hai |
|---|---|
| `Promise.all(list)` | Saari values, list ke order me. Ek bhi promise reject ho to wahi error throw hota hai |
| `Promise.allSettled(list)` | Har ek ka ek object: `{ status: "fulfilled", value }` ya `{ status: "rejected", reason }` |

Sirf `count.js` tumhari hai. `blocks.json` har shaam badalti hai.
