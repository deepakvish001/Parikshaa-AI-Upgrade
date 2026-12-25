Mess apna hafta ek lambi ledger mein likhta hai. Line `day item plates` batati hai ki kitni plates gayi. Negative number matlab plates wapas aayi. Price list mein `item price` hai.

**Function `grid` likho.** Use do file names milte hain: `$1` price list aur `$2` ledger. Comma wali table print karo.

- Pehli line: `item`, phir days usi order mein jis mein ledger mein pehli baar aaye, phir `plates` aur `money`.
- Ledger ke har item ki ek row, item ke dictionary order mein: naam, har din ka ek cell, item ki total plates, aur total plates guna uska price.
- Cell us item aur din ki plates ka jod hai. Wo `-` sirf tab hai jab ledger mein us jodi ki koi line nahi. Jod `0` ho to `0` print hota hai.
- Aakhri line: `TOTAL`, har din ka jod, saari plates ka jod aur saare money ka jod.
