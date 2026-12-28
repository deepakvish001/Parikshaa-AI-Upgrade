Aaji ki recipe me do parts aur pandrah steps hain. Wo aksar beech me ek step jod deti hain, isliye numbers haath se koi nahi likhna chahta. **`style.css` me aisa karo ki page khud steps ko number de aur unke minutes dikhaye.** HTML pakka hai aur usme koi step number nahi. Har `.part` me ek list `.steps` hai, jisme `.step` items hain.

**Number** `.step::before` me hai:

- Wo part ka number, ek dot, aur us part me step ka number hai: `1.1`, `1.2` … `1.10`, phir `2.1` … `2.5`.
- Part pehle se gina jaata hai, diye hue CSS ke counter `part` se. Steps ko `step` naam ke counter se gino.
- Aakhri digit ke baad kuch nahi aata.

**Time** `.step::after` me hai:

- Wo step ka `data-min`, ek space, aur `min` word hai. Minutes HTML se padhe jaate hain, CSS me likhe nahi jaate.
- Jis step me `data-min` nahi, uska time label bilkul nahi hota, khaali bhi nahi.

Dono labels ka look diya hua hai; use rehne do. Har label bas apne text jitna chauda hai, isliye `1.10` `1.9` se chauda hai. Page kabhi sideways scroll nahi karta, 320 px se upar.

Jaise, pehla step dikhta hai: `1.1`, "Wash the chana dal and soak it.", `30 min`. Teesra `1.3` dikhata hai aur uska koi time nahi.
