**`app/api/treks/[slug]/roll/route.ts` badlo taaki wo walkers ki CSV file download ke liye de.** Pehle page ke links `/api/treks/chandni-pass/roll` par jaate hain, jahan abhi browser me sirf JSON dikhta hai. `lib/roll.ts` ka `rollOf(slug)` taiyaar hai.

- Pehli line `Name,Village,Note` hai. Phir har walker ki ek line, diye order me. Lines `\n` se khatam hoti hain.
- Comma ya double quote `"` wali value double quotes me hoti hai, aur andar ka har double quote do baar likha jaata hai. Baaki values waisi hi. Khaali note khaali value hai.
- Header `content-type` `text/csv` hai, charset `utf-8` ke saath.
- Header `content-disposition` browser ko batata hai ki jawab ko trek ke naam wali file ki tarah rakho: `chandni-pass-roll.csv`, `barfila-lake-roll.csv`.
- Bina walkers wale trek ki sheet me sirf pehli line.
- Jo trek hai hi nahi uska jawab `404` aur JSON `{"error": "…"}` hai, aur wo file nahi.

**Example**, Chandni Pass ki do lines:

```
Zoë D'Souza,"Neelgaon, upper lane",own tent
Anand Kumar,Sarola,"known as ""Chhotu"""
```
