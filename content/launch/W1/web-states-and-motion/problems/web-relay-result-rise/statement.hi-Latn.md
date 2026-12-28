Sports day par relay ka result peeche se bataya jaata hai: third, second, aur phir winner. Page par ek button hai aur teen lanes, har ek me ek bar: `.third`, `.second` aur `.first`, sabki class `.bar`. Button taiyaar hai: wo `#podium` par class `shown` lagata hai, aur agli baar dabane par ("Hide the result") hata deta hai. **`rise.css` likho** taaki bars ek ke baad ek upar aayein.

- **`shown` ke bina** koi bar nahi dikhta.
- **`shown` ke saath** har bar ek baar neeche se uth kar apni jagah aata hai, `transform` aur `opacity` se, `0.6s` me.
- Teeno ke liye **ek hi** harkat hai, `@keyframes rise`. Sirf delays alag hain:

| Bar | Kab shuru |
|---|---|
| `.third` | `0s` |
| `.second` | `1.5s` |
| `.first` | `3s` |

- Apni baari se pehle bar nahi dikhta, ek pal ke liye bhi nahi.
- Apni baari ke baad wo rehta hai: poora dikhta hua, apni jagah par, poori oonchai me.
- "Hide the result" ke baad koi bar nahi dikhta, aur "Show the result" phir third place se shuru karta hai.

**Example.** "Show the result" dabao: Banyan House turant upar aata hai, Peepal House 1.5 second baad, Neem House 3 second baad. Thodi der me teeno khade hain, aur khade rehte hain.
