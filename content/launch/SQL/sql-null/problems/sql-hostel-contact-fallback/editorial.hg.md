## Samasya

**Har student ke liye pehla maujood phone number chuno: apna, phir parent, phir guardian.**

Sample me Bhumi ka apna phone nahi hai, isliye warden uske parent ko call karta hai. Chhavi ke paas apna aur guardian dono number hain, aur apna jeetta hai.

## Samasya samjho

`COALESCE` apne arguments baayein se daayein dekhta hai aur pehla jo NULL nahi hai, woh lautata hai. NULL tabhi lautata hai jab har argument NULL ho.

> **Note:** Arguments ka kram hi niyam hai. Do ko adal badal do to query chalti rahegi, par warden galat insaan ko call karega.

## Hal tak pahuncho

Chaar student try karo: sirf apna phone, sirf guardian ka phone, teeno bhare hue, aur kuch bhi nahi.

**Kyun ye example?** Har ek alag argument par rukta hai, isliye chhoota hua ya galat jagah rakha column pakda jata hai.

Aakhri case me aisi value chahiye jo kabhi NULL na ho. Aakhri argument me pakka text yahi karta hai, kyunki us tak tabhi pahunchte hain jab saare box khali hon.

## Code likho

Ek `COALESCE` likho jisme teen column aur default ho, uska naam `contact` rakho, aur `roll_no` par sort karo. `WHERE` ki zaroorat nahi: har student aana chahiye.

Doosra tab `IFNULL` use karta hai, jo theek do argument leta hai, isliye use ek ke andar ek rakhna padta hai.

[[code-tabs]]

## Jaancho aur seekho

Dekho ki saare box khali wale student par `no number` aaye, khali jagah nahi. Do students ka parent number same ho sakta hai; dono rows rehti hain. Khali table par koi row nahi aati.

**Time complexity:** har row ek baar padhi jati hai, `O(n)`. Primary key ke kram me padhne se alag sort nahi karna padta.
