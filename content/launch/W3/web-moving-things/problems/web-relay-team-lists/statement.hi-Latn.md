Coach relay team ko keyboard se tay karte hain. **`script.js` likho**: `runners.js` ki dono lists draw karo, aur keys se runner ko le jaane do.

**Har runner ek `<li>` hai**, `#team` ya `#reserves` me, jiske andar ek `<button class="runner">` hai. Uska text naam hai. Jab tak wo runner haath me hai, `aria-pressed` `"true"` hai, warna `"false"`.

**Keys, us runner par jis par focus hai**

| Key | Kya hota hai | `#said` |
|---|---|---|
| `Space`, `Enter` ya click | uthata hai | `Asha, picked up, 1 of 3 in Team` |
| wahi phir se | rakhta hai | `Asha, put down, 2 of 3 in Team` |
| `ArrowUp`, `ArrowDown` | ek jagah upar ya neeche | `Asha, 2 of 3 in Team` |
| `ArrowLeft` | Team me | `Latha, 2 of 4 in Team` |
| `ArrowRight` | Reserves me | `Asha, 1 of 4 in Reserves` |
| `Escape` | wapas wahin jahan se uthaya tha, aur rakh diya | `Asha, back, 1 of 3 in Team` |

- Doosri list me runner **usi number ki jagah** leta hai, ya aakhri jagah agar wo list chhoti pade.
- Team me pehle se 4 hain to `ArrowLeft` kisi ko nahi sarkata: `#said` me `Team is full` hai, runner haath me hi rehta hai.
- List ke sire par, ya usi taraf pehle se hone par, arrow kuch nahi badalta.
- Jo runner haath me nahi hai us par arrows aur `Escape` kuch nahi karte.
- Doosra runner uthane par pehla jahan hai wahin rakha jaata hai.

Har kadam me **focus runner par hi rehta hai**. Khaali list bhi runners leti hai.
