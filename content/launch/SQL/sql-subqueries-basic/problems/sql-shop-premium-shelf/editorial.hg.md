## Samasya

**Woh listed products dikhao jinki price average listed product se zyada hai.**

## Samasya samjho

Jis number se compare karna hai woh kahin stored nahi hai. Use isi table se nikaalna hai, phir filter mein lagana hai.

- Average sirf listed products ka hota hai.
- `AVG` NULL prices chhod deta hai, aur humein yahi chahiye.
- 0 bhi asli price hai aur ginti hai.
- Average ke barabar price kaafi nahi hai.

## Hal tak pahuncho

`WHERE price > AVG(price)` error deta hai: `WHERE` ek baar mein 1 row dekhta hai, aur `AVG` ko kai rows chahiye. Isliye average ko brackets ke andar apni alag query mein rakhte hain. Woh 1 value deti hai, ise **scalar subquery** kehte hain.

Listed prices 100, 200, 500 aur 600 lo. Average 350 hai, to 600 aur 500 pass hote hain.

**Kyun ye example?** Yeh 2 steps dikhata hai: pehle 1 number, phir normal filter.

**Subquery ko apna `WHERE` chahiye: bahar wala filter uske andar nahi pahunchta.**

> **Note:** Yeh subquery outer row par depend nahi karti, isliye ise ek hi baar nikala ja sakta hai.

## Code likho

Reference scalar subquery se compare karta hai. Doosra tab CTE mein average banakar har row se join karta hai.

[[code-tabs]]

## Jaancho aur seekho

Bahut badi price wala hataya product, bina price wala product, aur average ke bilkul barabar price test karo.

> **Note:** `AVG` ke andar `COALESCE(price, 0)` bina price wale products ko free ginega aur average neeche kheench dega.

**Time complexity:** average ke liye 1 scan, filter ke liye 1 scan aur result ka sort, yaani `O(n log n)`.

**Common mistakes:** subquery ke andar `listed = 1` bhoolna, `>=` lagana, aur NULL ko 0 banana.
