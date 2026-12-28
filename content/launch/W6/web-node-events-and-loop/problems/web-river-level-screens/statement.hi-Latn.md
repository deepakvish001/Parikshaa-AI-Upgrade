Dam ke control room me screens din bhar khulti aur band hoti hain. Sab ek hi river feed se judi hain, jo kabhi nahi rukti. **`screens.js` ke dono functions likho.**

`feed` ek `EventEmitter` hai. Wo `"level"` ke saath metre bhejta hai, `"gate"` ke saath gate ki haalat, aur radio fail ho to `"error"` ke saath ek `Error`. `print(line)` ek line print karta hai.

| Function | Kya karta hai |
|---|---|
| `watchFeed(feed, print)` | Subah ek baar call hota hai. Phir har `"error"` par `feed error: <the error's message>` **ek hi baar** print hota hai, chahe koi screen khuli na ho, ek ho ya kai hon, aur program chalta rehta hai |
| `openScreen(feed, name, print)` | Screen level par `<name>: 3.2 m` aur gate par `<name>: gate open` print karti hai. Screens usi order me print karti hain jisme khuli thi. Ek function return karta hai jo ise band karta hai |

**Screen band karna**

- Wo aage kuch print nahi karti, aur feed par uska kuch nahi bachta.
- Baaki screens aur `main.js` ki record book pehle jaise sunti rehti hain.
- Dobara band karne se kuch nahi badalta. Usi naam ki nayi screen baad me khul sakti hai.

`main.js` din ki file ke steps chalata hai. `visits 30` tees screens kholta aur band karta hai. `count` feed ke listeners batata hai: sab screens band hon to `listeners: level 1, gate 0` aana chahiye (record book wala ek). Standard error par kuch nahi aana chahiye.

`node main.js day.txt` ye print karta hai:

```
record: 3.2 m
dam: 3.2 m
bridge: 3.2 m
dam: gate open
bridge: gate open
record: 3.4 m
bridge: 3.4 m
the day is over
```
