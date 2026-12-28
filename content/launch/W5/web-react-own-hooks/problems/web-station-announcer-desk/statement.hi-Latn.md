Ek chhote station par ek hi loudspeaker hai, isliye announcements queue me rukte hain. Abhi hook `useQueue` kuch nahi karta. **`useQueue` ko `use-queue.ts` me likho.** Baaki files fixed hain.

`const { playing, waiting, add, playNext, clear } = useQueue()`

- `playing` loudspeaker par chal raha text hai, shuru me `null`. `waiting` ruke hue texts ki list hai, shuru me khaali.
- `add(text)` text ko `waiting` ke ant me rakhta hai.
- `playNext()` `waiting` ka pehla text nikaal kar use `playing` banata hai. Kuch ruka na ho to kuch nahi karta: `playing` wahi rehta hai.
- `clear()` `waiting` ko khaali karta hai. `playing` wahi rehta hai.

**Teeno functions pehle draw se aakhri tak wahi rehte hain, aur hamesha sabse nayi queue par kaam karte hain.** Ek click ki kai calls, sab ginti hain.

Desk control room ki line ko ek effect me join karta hai jiski list `[add, playNext, clear]` hai. Naya function dobara join karata hai, aur panel ginta hai: `Joined 1 time`, yahi rehna chahiye. Uske buttons line ko mile functions bulate hain.

Type error ke saath Submit pass nahi hota.

**Example.** `Tea stall is open` likho aur Add dabao, phir Send one: do announcements ruke hain, doosra `Katni local, platform 1`. Play next dabao: loudspeaker par `Tea stall is open` hai. Panel kehta hai `Joined 1 time`.
