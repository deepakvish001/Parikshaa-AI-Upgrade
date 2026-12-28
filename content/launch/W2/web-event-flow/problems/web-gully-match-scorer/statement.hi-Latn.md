Bittu ki gali me ek innings 8 balls ki hoti hai. **`script.js` likho** taaki pad score rakhe.

Locked `scoreboard.js` kisi button ko nahi jaanti. Wo `#match` par un events ko sunti hai jo `#pad` ke andar se upar aate hain. **Unhe aap bhejte ho:**

| Event | Kab | `detail` |
|---|---|---|
| `ball` | pad ke kisi button par click | `{ runs: 4, out: false }`, `Wicket` ke liye `{ runs: 0, out: true }` |
| `innings-end` | ball 8 ya wicket 3 ke baad, ek baar | |
| `innings-start` | `New innings` par click | |

**Innings.** Jab tak wo chalti hai, pad ke buttons enabled hain aur `New innings` `disabled` hai; khatam ho to ulta. Ant me focus `New innings` par jaata hai, nayi shuruaat par button `0` par.

**Dhol.** 20 runs se `scoreboard.js` har ball ke baad `#match` par `twenty-up` bhejti hai. Uska `playDhol` har innings me sirf pehli baar bulao.

**`Commentary`** shuru me off hai. Click use on (`aria-pressed="true"`) ya off (`"false"`) karta hai. Jab tak wo on hai, `sayBall`, jo `scoreboard.js` me hi hai, har `ball` sunta hai aur ek line likhta hai.

**Keys.** `ArrowRight` aur `ArrowLeft` focus ko pad ke agle ya pichhle button par le jaate hain, aur kinaaron par ruk jaate hain. `Tab` ke liye pad ek hi stop hai: wo button jis par focus aakhri baar tha, shuru me `0`.

**Example.** `6`, `6`, `6`, `4`: `22/0`, `Ball 4 of 8` aur `Dhol played: 1`. Ek aur `6`: `28/0`, aur abhi bhi `Dhol played: 1`.
