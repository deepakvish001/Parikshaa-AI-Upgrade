**`script.js` likho** jo `runners.js` ki dono lists draw kare aur keys se runner ko le jaaye.

**Har runner `<li>`** `#team` ya `#reserves` me, andar `<button class="runner">` jiska text naam. Haath me ho to `aria-pressed` `"true"`, warna `"false"`.

**Focus wale runner par keys**

| Key | Kya | `#said` |
|---|---|---|
| `Space`, `Enter`, click | uthao | `Asha, picked up, 1 of 3 in Team` |
| wahi dobara | rakho | `Asha, put down, 2 of 3 in Team` |
| `ArrowUp`, `ArrowDown` | ek jagah upar/neeche | `Asha, 2 of 3 in Team` |
| `ArrowLeft` | Team me | `Latha, 2 of 4 in Team` |
| `ArrowRight` | Reserves me | `Asha, 1 of 4 in Reserves` |
| `Escape` | jahan se uthaya wahin, rakh diya | `Asha, back, 1 of 3 in Team` |

- Doosri list me **same number** ki jagah, ya list chhoti ho to aakhri.
- Team me 4 hon to `ArrowLeft` kisi ko na sarkaye: `#said` `Team is full`, runner haath me.
- List ke sire par ya usi taraf ho to arrow kuch na badle.
- Jo haath me nahi us par arrows/`Escape` kuch nahi.
- Doosra uthao to pehla jahan hai wahin rakha jaaye.

Har step me **focus runner par**. Khaali list bhi runners leti hai.
