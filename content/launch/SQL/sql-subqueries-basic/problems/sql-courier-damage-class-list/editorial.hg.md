## Samasya

**Har woh rider ek baar list karo jiski November mein kam se kam 1 damaged parcel complaint aayi.**

## Samasya samjho

Hum sirf rider ki details print karte hain. `complaints` table bas yeh tay karta hai ki list mein kaun aayega.

- Ek rider ki bahut complaints ho sakti hain, par woh ek hi baar aata hai.
- `raised_at` mein time bhi hai, to 30 November `23:59` tak chalta hai.

## Hal tak pahuncho

**Pehle complaint wale rider ids ka set banao, phir har rider se poochho: kya tum is set mein ho?** Yahi subquery ke saath `IN` hai.

Ek rider lo jiski 3 damaged complaints hain. **Kyun ye example?** Join is rider ki 3 rows banata hai, jabki `IN` sirf haan ya na poochhta hai, to rider ek baar aata hai.

Dates ke liye half open range lo: `'2026-11-01'` se shuru, aur `'2026-12-01'` se pehle tak.

> **Note:** `BETWEEN '2026-11-01' AND '2026-11-30'` aakhri din kho deta hai, kyunki `'2026-11-30 10:00'` sort mein `'2026-11-30'` ke baad aata hai.

## Code likho

Pehla tab `IN` use karta hai. Doosra join karke `DISTINCT` se repeat hatata hai. Wahan output mein `rider_id` rakhna zaroori hai, warna ek naam wale 2 riders mil jaayenge.

[[code-tabs]]

## Jaancho aur seekho

Sample mein andar wali query sirf rider 1 deti hai, to sirf Meena print hoti hai.

> **Note:** `rider_id = (subquery)` chhote data par theek dikhta hai, par SQLite chupchaap sirf pehli row leta hai. Jab subquery kai values de sakti ho to `IN` use karo.

List ke andar NULL id se `IN` ko koi dikkat nahi: woh kisi se match nahi karti.

**Time complexity:** set banane ke liye `complaints` ka ek scan, phir har rider ka lookup aur sort: lagbhag `O(C + R log R)`.
