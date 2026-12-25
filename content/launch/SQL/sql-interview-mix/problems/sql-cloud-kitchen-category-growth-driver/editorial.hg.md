## Samasya

**Har category ki month-by-month report do: badlaav, growth aur wo ek dish jisne badlaav ko dhakela.**

## Samasya samjho

Detail ke do level saath chalte hain: category ka total aur uske andar har dish. Months aur dishes dono gayab ho sakte hain.

> **Note:** Jo cheez gayab ho gayi uska bhi badlaav hota hai. Is month ki rows se shuru hone wala join use kabhi nahi dekhta.

## Hal tak pahuncho

Chicken January mein 500 ka bikta hai aur February mein kuch nahi. Girawat usi ne chalayi, par February mein Chicken ki koi row nahi. **Kyun ye example?** Ye dish ke badlaav ko sirf is month ki dishes se banane ko galat saabit karta hai.

Pehle har category ka calendar banao, orders `LEFT JOIN` karo aur `LAG` lo. Dishes ke liye `UNION ALL` se har order do baar rakho: jaisa hai waisa, aur agle month mein minus ke saath. Dish aur month par jod se is month minus pichhla month milta hai, gayab month 0 gina jata hai.

Sirf wo dishes rakho jinka sign category jaisa hai, phir size aur naam se pehli lo.

## Code likho

Doosra tab months ko integer number deta hai aur dono months par correlated subquery se driver nikalta hai.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample mein Kulfi badhi par Dessert gira, isliye driver Kheer hai.

**Time complexity:** N orders ke liye `O(N log N)`, kyunki calendar mein sirf categories guna months hain.

**Aam galtiyan:** sirf sales wale months par `LAG`, `NULLIF` lagana jisse negative base par bhi percent aa jaye, aur kisi bhi disha ka sabse bada badlaav chunna.
