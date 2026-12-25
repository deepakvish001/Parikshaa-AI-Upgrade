## Samasya

**Wo 3 snacks dhoondo jo har rupaye me sabse zyada grams dete hain.**

Sample me Poha 20 rupaye me 200 grams deta hai, yaani har rupaye me 10 grams, jo kisi bhi doosre item se zyada hai.

## Samasya samjho

Value ek calculation hai, table me rakha column nahi. SQL me aap expression par bhi sort kar sakte ho.

> **Note:** SQLite me integer ko integer se bhaag do to fraction gir jaata hai: `90 / 20` ka jawab `4` hai, `4.5` nahi.

Isliye alag value wale do items barabar dikh sakte hain. Fraction bachane ke liye pehle `1.0` se guna karo.

## Hal tak pahuncho

20 rupaye me 90 grams aur 25 rupaye me 100 grams lo.

**Kyun ye example?** Asli values 4.5 aur 4 hain, par integer division dono ko 4 batata hai, aur phir tie-break galat item chun leta hai.

Phir tie-break jodo: `price` ascending, aur `name` ascending. Names unique hain, isliye order poora ho jaata hai. Aakhir me `LIMIT 3` pehli teen rows rakhta hai.

## Code likho

Value par ghatte kram me sort karo, phir do tie-breaks, phir result limit karo. Doosra tab har gram ke rupaye par badhte kram me sort karta hai, jo wahi order hai.

[[code-tabs]]

## Jaancho aur seekho

Barabar value wale do items check karo, jaise 20 rupaye me 100 grams aur 10 rupaye me 50 grams: 10 rupaye wala pehle aata hai. Table me do hi items hon to dono lautte hain.

**Time complexity:** `n` rows ka ek scan aur ek sort, yaani `O(n log n)`.

**Aam galtiyan:** integer division, aur tie-break bhool jaana.
