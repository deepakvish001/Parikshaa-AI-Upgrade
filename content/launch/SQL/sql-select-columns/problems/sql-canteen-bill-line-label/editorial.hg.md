## Samasya

**Har bill line ko ek text banao, jaise `2 x Samosa = Rs 30`.**

Pehle sample mein Rs 15 ke 2 samose `2 x Samosa = Rs 30` bante hain, aur Rs 10 ki 3 chai `3 x Tea = Rs 30`.

## Samasya samjho

Output mein ek column hai aur utni hi rows jitni table mein. Kuch filter nahi hota: cancel hui line 0 dikhati hai aur return negative amount. Do ek jaisi lines do asli orders hain.

> **Note:** `+` numbers ko jodta hai. SQLite mein text jodne ke liye `||` use karo.

## Hal tak pahuncho

Chahiye hue text ko tukdon mein todo: quantity, text ` x `, item, text ` = Rs ` aur amount. Inhe isi order mein jodo. Fixed tukde single quotes mein jaate hain, aur spaces quotes ke andar hone chahiye.

**Kyun ye example?** Amount wala tukda tricky hai. `||` `*` se pehle chalta hai, isliye brackets ke bina SQL pehle text ko `qty` se jodega aur phir us text ko price se multiply karega. Answer line nahi, ek number ban jaata hai. `qty * unit_price` ke around brackets ise theek karte hain.

## Code likho

Column ka naam `bill_line` rakho. Doosri query `printf` use karti hai, jahan `%d` poore number ke liye hai aur `%s` text ke liye.

[[code-tabs]]

## Jaancho aur seekho

Row (Samosa, 2, 15) par dry run: amount 30 hai, aur tukde milkar `2 x Samosa = Rs 30` dete hain. Phir return check karo: -1 chai se `-1 x Tea = Rs -10` banta hai.

**Time complexity:** `bill_lines` ka ek scan, `O(n)`. Koi sort nahi hai, aur index se fayda nahi, kyunki har row padhni hi hai.

**Common mistakes:** `DISTINCT` lagana, jisse dobara wale orders gayab ho jaate hain; cancel hui lines hata dena; item se group karna, jo alag lines ko mila deta hai.
