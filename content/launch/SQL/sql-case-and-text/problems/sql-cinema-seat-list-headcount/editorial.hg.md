## Samasya

Comma wali lists ke andar chhupi seats gino, har show ke liye jodo, aur capacity se ghatao.

## Samasya samjho

Ek booking row mein kai seats ho sakti hain, isliye rows ginna galat hai. `k` commas wali list mein `k + 1` seats hoti hain, sivaay jab list hi na ho. NULL aur `''` ka matlab zero seats. Bina booking wala show bhi saari khaali seats ke saath dikhna chahiye.

## Hal tak pahuncho

SQL mein "commas gino" wala function nahi hai, par hum naap sakte hain. `REPLACE` se saare commas hatao aur lengths compare karo: antar hi commas ki ginti hai.

1. `'A1,A2,A3'` ki length 8 hai, commas ke bina 6, yaani 2 commas aur 3 seats. **Kyun ye example?** Isse plus one samajh aata hai.
2. `''` mein 0 commas hain. Formula 1 seat bolta hai. **Kyun ye example?** Yahi trap hai: khaali list ko apni alag branch chahiye.
3. `'BOX12'`. **Kyun ye example?** Length ko 3 se divide karna sirf do character wale labels par chalta hai.

`b.seats <> ''` sirf asli list ke liye true hai. NULL ke liye yeh unknown hai, isliye `CASE` tab bhi `ELSE 0` par jaata hai.

> **Note:** Plus one `SUM` ke andar hona chahiye, har booking par ek baar. Bahar rakhoge to har show par sirf ek judega.

## Code likho

`shows` se `LEFT JOIN` lagao taaki bina booking wale shows NULL booking ke saath bache rahein, phir show par group karo. `COALESCE` total ko 0 rakhta hai. Doosra tareeka recursive CTE hai jo ek-ek seat kaat kar pieces ginta hai; usse labels bhi dekh sakte ho, par kaam zyada hota hai.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample mein `'A1,A2,A3'` se 3, `'B4'` se 1 aur `'C7,C8'` se 2 milte hain.

**Time complexity:** bookings par ek pass, har row par show ka hash ya index lookup, phir shows ka sort: `O(B * L + S log S)`, jahan `L` list ki length hai. Asli system mein har seat ki alag row behtar design hai.

**Aam galtiyan:** plus one bhoolna, `''` ko ek seat ginna, aur inner join lagana.
