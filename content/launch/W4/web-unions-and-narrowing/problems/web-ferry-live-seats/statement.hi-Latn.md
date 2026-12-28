Page ek jetty se ferry ki khaali seats poochta hai, aur jawab aane me time lagta hai. Page ka state sirf ek list hai, isliye khaali list ka matlab ek saath "abhi ruko", "jawab nahi aaya" aur "aaj ferry nahi" sab hai. **`state.ts` me type `State` naye sire se likho, aur `view` aur `load` theek karo.** Baaki files fixed hain.

Har `State` me `jetty` hai aur ek field `step`:

| `step` | State me aur kya | Card ka `message` | `tone` |
|---|---|---|---|
| `waiting` | kuch nahi | `Asking Kanak Ghat…` | `wait` |
| `failed` | kuch nahi | `Rampur Ghat did not answer.` | `bad` |
| `done` | `ferries` | neeche dekho | `good` |

- Done, list me koi ferry nahi: `No ferry from Sona Ghat today.`
- Done, warna: `Seats left from Kanak Ghat: 17`, chahe jod `0` ho, aur har ferry ki ek row: `06:30, seats left 12`. Baaki kisi card me rows nahi hoti.

**`load(jetty, show)`** `show` ko turant waiting state ke saath call karta hai, phir done ya failed ke saath. `server.ts` ka `askJetty` ek promise deta hai, jo koi jawab na de to fail hota hai.

**Types sahi baithne chahiye.** `proof.ts` me teen bematlab states hain jinhe tumhare type ko mana karna hai. Jab tak type error hai, Submit pass nahi hota. `any`, `as` ya `@ts-` comment mat likho.

**Example.** `Rampur Ghat` chuno: thodi der me card kehta hai `Rampur Ghat did not answer.`
