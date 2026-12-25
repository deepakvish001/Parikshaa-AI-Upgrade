## Samasya

**Har order ko us contract se price karo jo uski date par chal raha tha, phir supplier ke hisaab se total karo.**

## Samasya samjho

- Match ko 3 cheezein chahiye: supplier, part aur period ke andar date.
- Dono end dates shamil hain.
- Chal rahe contract mein `valid_to` NULL hai.
- Unpriced order bhi `orders` mein ginta hai.

## Hal tak pahuncho

Sirf supplier aur part par match karo to **har** period ki ek row milti hai, aur orders baar baar ginte hain. Date range hi ek row chunti hai.

**Poori date range `LEFT JOIN` ke `ON` clause mein rakho.**

Periods overlap nahi karte, isliye har order ko 0 ya 1 match milta hai. `COUNT(*)` orders ki ginti hai, aur jin rows mein `contract_id` NULL hai woh unpriced hain.

Sample 1 mein dono COIL orders April se pehle ke hain, to dono 40 lagate hain aur value 600 hai, chahe 50 wala price bhi maujood hai.

**Kyun ye example?** Yeh dikhata hai ki naya price purane orders ko nahi chhuna chahiye.

> **Note:** ISO date text dates ki tarah hi sort hota hai, isliye `>=` aur `<=` seedha chalte hain.

## Code likho

Pehla tab range par join karta hai. Doosra har order ke liye subquery se ek price dhoondhta hai.

[[code-tabs]]

## Jaancho aur seekho

Period ke pehle aur aakhri din ke orders, saare periods ke baad ke orders, aur aisa part test karo jiska contract sirf doosre supplier ke paas hai.

> **Note:** 0 wala free price bhi priced hai, isliye zero value nahi, gayab contract check karo.

**Time complexity:** har order apne supplier aur part ke contracts se compare hota hai, phir grouping `O(n log n)` mein sort karti hai. (`supplier_id`, `part_code`) par index madad karta hai.

**Common mistakes:** end date chhod dena, chal rahe contracts gira dena aur inner join lagana.
