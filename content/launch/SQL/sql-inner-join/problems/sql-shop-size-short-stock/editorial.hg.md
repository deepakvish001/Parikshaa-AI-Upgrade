## Samasya

**Un order lines ko report karo jo same product aur size ke stock se zyada units maangti hain.**

## Samasya samjho

Stock ek pair ka hota hai: product aur size. Akela `product_id` `variants` ki ek row nahi pehchaanta; primary key (`product_id`, `size`) hai.

- NULL `stock` ka matlab unknown hai. `quantity > NULL` true nahi hota, isliye line report nahi hoti.
- Barabar quantity aur stock pack ho sakte hain.
- Jis line ki variant row nahi hai, uske paas compare karne ko kuch nahi, aur inner join use hata deta hai.

## Hal tak pahuncho

Line 2 product 10, size L maangti hai. Product 10 ki do rows hain, M mein 5 aur L mein 1. Sirf L wali row sahi hai.

**Kyun ye example?** Agar hum sirf product par match karte, to line 2 M wali row se bhi milti, aur doosri lines doosre size ke stock se compare hoti.

**Jab key mein do columns hain, to join condition mein bhi do columns chahiye.** Dono ko `AND` ke saath `ON` mein rakho.

> **Note:** Join likhne se pehle poochho ki doosri taraf ek row ko kaunse columns unique banate hain. Un sab par join karo.

## Code likho

Reference dono conditions saaf likhta hai. Doosra tab `USING` use karta hai, jo isliye chalta hai kyunki naam same hain.

[[code-tabs]]

## Jaancho aur seekho

Sample 1 par lines 2 aur 4 report hoti hain. Line 1, 5 mein se 3 maangti hai aur line 3, 8 mein se 8.

> **Note:** Agar join driving table se zyada rows de, to samjho koi condition missing hai.

**Time complexity:** har line primary key index mein ek lookup karti hai, to `n` lines aur `v` variants ke liye `O(n log v)`.

**Common mistakes:** sirf `product_id` par join, `>=` likhna, aur NULL stock ko 0 bana dena.
