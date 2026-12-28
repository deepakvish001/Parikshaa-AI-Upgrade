Trek shuru hone se pehle leader naam pukaarta hai. Use list spreadsheet me chahiye, ya kaagaz par. Pehle page ke links `/api/treks/chandni-pass/roll` par le jaate hain, par aaj wahan browser me sirf JSON dikhta hai.

**`app/api/treks/[slug]/roll/route.ts` badlo** taaki wo download karne ke liye ek CSV file de. `lib/roll.ts` ka `rollOf(slug)` taiyaar hai.

- Pehli line `Name,Village,Note` hai. Phir har walker ki ek line, diye hue order me. Lines `\n` se khatam hoti hain.
- Jis value me comma ya double quote `"` ho wo double quotes ke andar hoti hai, aur uske andar ka har double quote do baar likha jaata hai. Baaki sab values waise hi likhi jaati hain, bina quotes ke. Khaali note khaali value hai.
- Header `content-type` `text/csv` hai, charset `utf-8` ke saath.
- Header `content-disposition` browser ko batata hai ki jawab ko file ki tarah rakho, trek ke naam ke saath: `chandni-pass-roll.csv`, `barfila-lake-roll.csv`.
- Jis trek me koi walker nahi uski sheet me sirf pehli line hai.
- Jo trek hai hi nahi uska jawab `404` aur JSON `{"error": "…"}` hai, aur wo file nahi hai.

**Example**, Chandni Pass ki do lines:

```
Zoë D'Souza,"Neelgaon, upper lane",own tent
Anand Kumar,Sarola,"known as ""Chhotu"""
```
