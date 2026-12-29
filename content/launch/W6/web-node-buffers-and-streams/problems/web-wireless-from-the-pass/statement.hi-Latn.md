**`stage.js` me async generator `toText(pieces)` likho.** Ye thode-thode bytes me aati report ko decode karta hai, taaki har letter aate hi padha ja sake. `main.js` use wireless aur screen ke beech pipeline me lagata hai.

`pieces` ek ke baad ek Buffers deta hai, kahin se bhi kate hue. Sab milkar ek UTF-8 text hain.

- **Har piece ke baad**, agla maangne se pehle, ek text yield karo: wo saare letters jo ab poore ho gaye aur pehle diye nahi gaye. Aisa koi na ho to kuch yield mat karo, ya `""` karo.
- Jis letter ke saare bytes nahi aaye wo roka jaata hai. Usse pehle ke letters nahi.
- **Pieces khatam ho jaayein** aur koi letter adhoora ho, to uske liye ek `\uFFFD` (`�`) yield karo. Warna aur kuch nahi aata.
- Kai reports ek hi samay aa sakti hain. Wo aapas me milni nahi chahiye.

**Example.** `node main.js pass.txt --piece=5` aise shuru hota hai:

```
piece 536e6f772c
  text "Snow,"
piece 20e2889234
  text " −4"
piece c2b04320f0
  text "°C "
piece 9f8f9420e0
  text "🏔 "
```

`--dies-after=17` ke saath line 17 bytes ke baad band ho jaati hai, `🏔` ke andar, aur aakhri lines ye hain:

```
line closed
  text "�"
pass.txt: Snow, −4°C �
```
