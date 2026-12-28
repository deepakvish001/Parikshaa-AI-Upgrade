Dam ka gauge jo dekhta hai pukaarta hai, aur pehre wale jawab dete hain. **`watch.js` me `setWatch(dam)` likho.** `dam` Node ke `node:events` ka ek `EventEmitter` hai: `main.js` har dam ke liye ek banata hai, use ek baar `setWatch` ko deta hai, aur phir `day.txt` ke events bhejta hai.

| Event, apni value ke saath | Kya hota hai |
|---|---|
| `level`, metres | Pehle `noted: 412 m` print hota hai, phir `keeper hears: 412 m` |
| `danger`, metres | Sirf pehli baar: `siren: 415 m` print karo, phir usi dam par utne hi metres ke saath event `open-gates` bhejo. Baad ka koi `danger` kuch nahi badalta |
| `shift-over`, koi value nahi | Keeper ghar gaya: uski line ab print nahi hoti, `noted` wali phir bhi hoti hai. Do baar aa sakta hai, ya kisi level se pehle bhi |

Har dam ka apna siren aur apna keeper hai.

`main.js` event bhejne se pehle `[` aur event print karta hai, aur theek baad me `]`. Tumhari saari lines in dono ke beech aati hain.

**Example.** Diye gaye `day.txt` par ye print hota hai

```
[ Tons level 412
noted: 412 m
keeper hears: 412 m
]
[ Tons danger 415
siren: 415 m
gate room: open at 415 m
]
[ Tons shift-over
]
[ Tons level 409
noted: 409 m
]
day over
```

`gate room` wali line `main.js` se aati hai, jo `open-gates` ko sunta hai.
