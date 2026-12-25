## Samasya

**Woh loads dhoondho jo us din rider ki gaadi ki limit se bhaari the.**

## Samasya samjho

Load ko apna rider aur date pata hai, gaadi nahi. Gaadi `roster` mein hai, aur roster ki ek row **do columns milke** pehchani jaati hai: `rider_id` aur `work_date`.

## Hal tak pahuncho

**Main idea: jab key mein do columns hon, to join condition mein dono chahiye.**

Ek chhota case: Asha ke paas Monday ko 20 kg wala scooter tha aur Tuesday ko 120 kg wali van. Tuesday ko woh 50 kg le jaati hai. **Kyun ye example?** Sirf rider par match karenge to load Monday ke scooter se bhi jud jaayega aur overweight dikhega. Sirf date par match karenge to doosre riders ki gaadiyon se jud jaayega.

> **Note:** Join likhne se pehle poocho ki doosri table ki ek row ko unique kya banata hai. Us jawab ka har column `ON` mein jaata hai.

## Code likho

`loads` se shuru karo, `roster` ko dono columns par join karo, phir limit ke liye `vehicles` aur naam ke liye `riders`. `weight_kg > max_kg` wali rows rakho. Inner join bina roster row wale ya NULL gaadi wale loads ko pehle hi hata deta hai. Doosra tab do column wala match row value se likhta hai.

[[code-tabs]]

## Jaancho aur seekho

Sample mein load 1 20 kg wale scooter par 30 kg hai, to excess 10 hai. Load 2 limit ke andar hai. Load 3 limit se 20 kg upar hai.

**Time complexity:** har load apni roster row primary key index se dhoondhta hai, to `L` loads aur `S` roster rows par joins ka kharch `O(L log S)` hai. `K` results sort karne mein `O(K log K)` lagta hai.

> **Note:** Theek limit jitna load allowed hai, isliye test `>` hai.

**Common mistakes:** sirf rider match karna (dinon ke saath rows multiply ho jaati hain), sirf date match karna, aur `>=` lagana.
