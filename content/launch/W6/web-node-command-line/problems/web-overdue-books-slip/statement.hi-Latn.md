Ek gaon ki library har Monday der se lautne wali kitabein padh kar sunati hai. `overdue.js` sab print karta hai; librarian chunna chahti hai. **`overdue.js` poora karo** taaki wo ye options samjhe. Register `books.js` hai, sirf padhne ke liye.

| Option | Short | Kya karta hai |
|---|---|---|
| `--village Rampur` | `-v` | Sirf is gaon ke members, spelling register jaisi |
| `--days 7` | `-d` | Sirf wo kitabein jo 7 din ya zyada late hain. Iske bina: 1 din ya zyada. `--days 0` me aaj lautne wali bhi judti hain |
| `--count` | `-c` | Sirf kitni kitabein, jaise `3` |
| `--help` | `-h` | `USAGE` print karta hai aur kuch nahi, exit code **0** |

Options ek saath aa sakte hain, kisi bhi order me. `node overdue.js -v Rampur --days 2` print karta hai

```
Godan | Meera | Rampur | 12
```

register ke order me. Aisi koi kitab na ho: kuch print nahi hota (`--count` ke saath `0`), aur exit code phir bhi **0**.

**Galat call** matlab: aisa option jo table me nahi, option bina value ke, ek faaltu word, ya `--days` ke saath digits wale poore number ke alawa kuch bhi (`seven`, `2.5`, bilkul khaali). Tab **standard error** par ek line aati hai, `overdue: ` aur aapke apne words, standard output khaali rehta hai, aur exit code **2** hota hai.

Padhne ka kaam `node:util` ka `parseArgs` karta hai. Use `options` do: har naam ke liye ek `type`, value aati ho to `"string"`, warna `"boolean"`, aur uska `short` letter. Wo `values` lautata hai, aur anjaan word par throw karta hai.
