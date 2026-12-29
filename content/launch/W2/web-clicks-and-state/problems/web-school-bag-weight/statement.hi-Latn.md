**`script.js` likho** taaki click se class 6 ke bachche ka bag bhare aur wazan `4000` gram se zyada kabhi na ho.

Page par saat `.thing` buttons; `data-grams` me wazan. Bag wali cheez par `aria-pressed="true"`, baaki par `aria-pressed="false"`. Bag khaali se shuru.

**Jo bag me nahi, us par click**

- Wazan 4000 gram ya kam rahe to andar. **Theek 4000 chalega.**
- Zyada ho to bahar rahe, `#weight` na badle, aur `#message` `Too heavy: that makes 4350 g`.

**Bag wali cheez par click** hamesha nikaalta hai.

**Do lines**

- `#weight`: `1700 g in the bag`, ya khaali me `0 g in the bag`.
- Kuch andar ya bahar jaate hi `#message` khaali.

Sui `scale.js` chalata hai.

**Example.** Bag me 900, 800, 1300 aur 750 gram, yaani 3750. Lunch box (600) mana: `Too heavy: that makes 4350 g`. Geometry box (250) aa jaata hai: `4000 g in the bag`, message gaya.
