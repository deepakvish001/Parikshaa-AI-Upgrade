## Samasya

Har wo hotel hatao jise same city ka koi dusra hotel **beat** karta hai. Jo bachta hai wo asli choices ki shortlist hai.

## Samasya samjho

Hotel tab rehta hai jab usse achhi deal na ho. Sasta lekin kam rating wala tumhe beat nahi karta, aur mehenga lekin behtar wala bhi nahi. Barabar twins ek dusre ko beat nahi karte.

## Hal tak pahuncho

Ye sawaal har row ke liye ek baar poocha jaata hai: kya koi behtar hotel hai? Correlated `NOT EXISTS` ise seedha bolta hai. Subquery outer row se `city` ke zariye judi hai.

Condition ke do hisse hain. Pehla, kisi cheez me kharab nahi: `price <=` aur score `>=`. Doosra, kisi cheez me behtar: price `<` ya score `>`. Doosre hisse ke bina hotel khud ko aur apne twins ko beat kar dega.

Bina rating wale hotel ka score 0 hai. NULL se seedha comparison kabhi true nahi hota, isliye `COALESCE` lagate hain.

**Kyun ye example?** Manali ka hotel 3, 2500 me 4.0 deta hai, jabki hotel 2, 2000 me 4.2. Wo dono me haarta hai, to hat jaata hai. Hotel 1 sabse sasta hai, to use koi beat nahi karta. Hotel 4 mehenga hai, lekin koi sasta hotel 4.8 tak nahi pahunchta.

> **Note:** Sirf "best price" aur "best rating" lene se hotel 2 jaise beech wale choices kho jaate hain.

## Code likho

[[code-tabs]]

## Jaancho aur seekho

Barabar twins, same price par alag rating, same rating par alag price aur bina rating wale hotels check karo.

**Time complexity:** `NOT EXISTS` query worst case me O(n²) hai. `hotels(city, price)` par index ho to har check city ke saste hotels tak simit rehta hai. Window wala version ek baar sort karta hai, to O(n log n) lagta hai.

**Beat nahi hua matlab: koi aisa nahi jo har jagah kam se kam barabar aur kahin behtar ho.**
