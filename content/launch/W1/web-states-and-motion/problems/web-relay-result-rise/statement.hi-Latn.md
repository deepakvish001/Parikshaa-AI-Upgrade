**`rise.css` likho** taaki teen result bars ek ke baad ek upar aayen. Page par ek button aur teen lanes, har ek me bar: `.third`, `.second`, `.first`, sab ki class `.bar`. Button tayyar: `#podium` par class `shown` lagata hai, agli baar ("Hide the result") hatata hai.

- **`shown` ke bina** koi bar nahi dikhe.
- **`shown` ke saath** har bar neeche se ek baar uth kar apni jagah aaye, `transform` aur `opacity` se, `0.6s` me.
- Teeno ke liye **ek** `@keyframes rise`. Sirf delay alag:

| Bar | Kab shuru |
|---|---|
| `.third` | `0s` |
| `.second` | `1.5s` |
| `.first` | `3s` |

- Baari se pehle bar ek pal bhi na dikhe.
- Baari ke baad rahe: poora dikhta, apni jagah, poori oonchai.
- "Hide the result" ke baad koi nahi, aur "Show the result" phir third se.

**Example.** "Show the result": Banyan House turant, Peepal House 1.5 second baad, Neem House 3 second baad. Phir sab khade rehte hain.
