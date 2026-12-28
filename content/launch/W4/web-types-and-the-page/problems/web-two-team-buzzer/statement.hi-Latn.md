College quiz me do teams ek hi keyboard par hain, aur host tay karta hai ki key kab ginti hai. **`buzzer.ts` me `listen` ko sahi karo.** Baaki files fixed hain; `board.ts` me wo teen functions hain jo tumhe chahiye.

- **Start** buzzers kholta hai: `say("Buzzers open")`.
- Jab wo khule hain, kisi team ki pehli key jeetti hai. Kaveri ke paas `a` aur `s` hain, Narmada ke paas `k` aur `l`. Us team ko **ek** point milta hai, line kehti hai `Kaveri was first`, aur agle Start tak buzzers band hain.
- **Stop** buzzers band karta hai: `say("Buzzers closed")`. Jeet ke baad bhi wo yahi kehta hai.
- Jab buzzers band hain, team ki key se kuch nahi badalta: na point, na line.
- Jo key kisi team ki nahi, wo kuch nahi karti. Buzzers khule rehte hain.
- `A` bhi `a` jaisa ginta hai: ho sakta hai Caps Lock on reh gaya ho.
- Buzzers khule hon tab bhi Start dobara dab sakta hai. Agla press phir bhi ek hi point deta hai.

Points har round me bane rehte hain.

**Types sahi baithne chahiye.** Jab tak type error hai, Submit pass nahi hota. Use chup mat karao: `any` nahi, `as` nahi, `@ts-` comment nahi, aur value ke baad `!` nahi.

**Example.** Start, phir `l`, phir `a`: line kehti hai `Narmada was first`, Narmada ke paas `1` hai aur Kaveri ke paas `0`.
