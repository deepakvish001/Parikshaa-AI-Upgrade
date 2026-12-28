Narkot me nadi ke gauge par ek camera nazar rakhta hai. Wo apni files base64 text me bhejta hai, aur uske diye naamon par bharosa nahi kiya ja sakta: `.png` asal me JPEG ho sakti hai. **`photos.js` me do functions likho.**

**`look(photo)`** ko `{ name, data }` milta hai, jisme `data` base64 me file hai. Wo teen fields return karta hai, teeno khud file ke baare me:

- `kind`: `png`, `jpeg`, `pdf` ya `gzip`, agar file us nishaan ke saare bytes se **shuru** hoti hai, warna `unknown`
- `size`: file me kitne bytes hain
- `start`: uske pehle chaar bytes hex me, chhote letters, bina space. Chhoti file jitna hai utna deti hai, khaali file `""`

| Kind | File in bytes se shuru hoti hai (hex) |
|---|---|
| `png` | `89 50 4e 47 0d 0a 1a 0a` |
| `jpeg` | `ff d8 ff` |
| `pdf` | `25 50 44 46 2d` |
| `gzip` | `1f 8b` |

**`packCaption(text)`** wapsi ke raaste ke liye hai, camera tak. `text` ke UTF-8 bytes base64 me return karo. Caption Hindi me bhi ho sakta hai.

**Example.** `main.js` diya hua hai. `node main.js photos.json` ye print karta hai

```
gate-1.png: jpeg, 11 bytes, starts "ffd8ffe0"
pass.jpg: png, 12 bytes, starts "89504e47"
  caption sent: UGFzcywgNiBhbQ==
bill.pdf: pdf, 9 bytes, starts "25504446"
fog.jpg: unknown, 3 bytes, starts "666f67"
```

Caption `Pass, 6 am` tha.
