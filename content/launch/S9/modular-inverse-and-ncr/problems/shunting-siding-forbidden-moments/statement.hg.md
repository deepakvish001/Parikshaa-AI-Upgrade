Ek engine dead-end siding par kaam karta hai. `n` wagons ek ke baad ek andar dhakelne hain. Kisi bhi samay wo aakhri wagon ko wapas bahar bhi kheench sakta hai. To kaam `2n` moves ki list hai: `n` pushes (`IN`) aur `n` pulls (`OUT`). Pull tabhi ho sakta hai jab siding me wagon ho.

Kuch moves ke baad `i` pushes aur `j` pulls ho chuke hote hain. Signal cabin `k` **red moments** `(i, j)` ki list deta hai. Moves ki list kabhi kisi red moment par nahi pahunchni chahiye.

**Wo move lists gino jo possible hain aur kabhi red moment par nahi pahunchti.** Do lists alag hain agar koi move alag hai. Ginti modulo `1000000007` print karo.

Function `countShunts(n, k, red)` likho (Python aur C me: `count_shunts`).
