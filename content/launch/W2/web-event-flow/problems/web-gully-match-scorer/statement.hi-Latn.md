**`script.js` likho** taaki pad 8 balls ki innings ka score rakhe.

Locked `scoreboard.js` buttons nahi jaanta. `#match` par `#pad` ke andar se aate events sunta hai. **Tum bhejte ho:**

| Event | Kab | `detail` |
|---|---|---|
| `ball` | pad button click | `{ runs: 4, out: false }`, `Wicket` par `{ runs: 0, out: true }` |
| `innings-end` | ball 8 ya wicket 3 ke baad, ek baar | |
| `innings-start` | `New innings` click | |

**Innings.** Chalte waqt pad buttons enabled, `New innings` `disabled`; khatam par ulta. Ant me focus `New innings` par, nayi shuruaat par button `0` par.

**Dhol.** 20 runs se `scoreboard.js` har ball par `#match` par `twenty-up` bhejta hai. Har innings me `playDhol` sirf pehli baar bulao.

**`Commentary`** shuru me off. Click on (`aria-pressed="true"`) ya off (`"false"`). On ho to `scoreboard.js` ka `sayBall` har `ball` sunta aur ek line likhta hai.

**Keys.** `ArrowRight` / `ArrowLeft` focus ko agle / pichhle pad button par, kinaron par ruk jaaye. `Tab` ke liye pad ek stop: aakhri focus wala button, shuru me `0`.

**Example.** `6`, `6`, `6`, `4`: `22/0`, `Ball 4 of 8`, `Dhol played: 1`. Ek aur `6`: `28/0`, phir bhi `Dhol played: 1`.
