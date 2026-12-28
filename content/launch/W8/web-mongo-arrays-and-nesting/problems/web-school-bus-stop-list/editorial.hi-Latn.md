## Idea

List ko padhna, badalna aur wapas likhna zaroori nahi. Update khud keh sakta hai ki list ke saath kya hona chahiye, aur database ye ek hi kadam me kar deta hai.

[[code-tabs]]

## Har kaam ka ek operator

- **`$addToSet`** element tabhi jodta hai jab wo pehle se na ho. `$each` ke saath wo aapki list me se guzarta hai aur har naam ke liye yahi karta hai.
- **`$pull`** har wo element nikaalta hai jo value ke barabar hai.
- **`$pop`** ek kinare se ek element hataata hai: `1` aakhri hai, `-1` pehla.

Kram ke baare me ek baat. `$addToSet` nayi cheez purani ke baad rakhta hai. Par kai naye elements aapas me kis kram me aayenge, iska vaada MongoDB ka manual nahi karta, isliye statement ne ise khula chhoda hai. Jab ye kram zaroori ho, to naam ek ek karke jodo.

## Aam galtiyan

- **`$push`** bina dekhe jodta hai. Doosre click ke baad `Rice Mill` route par do baar hota hai.
- **`$addToSet: { stops: stops }`** bina `$each` ke ek hi element jodta hai, aur wo element aapki poori list hai: `["School", ["Fish Market", "Lake View"]]`.
- **`$pop` ulta.** List ki jagahon ko socho: wo daayein taraf badhti hain, isliye plus matlab daayan kinara.
- **404 ke liye `modifiedCount`.** Jab har stop pehle se hai, to kuch modify nahi hota, par route to hai. Wo mila ya nahi, ye `matchedCount` batata hai.
- **Padhna, JavaScript me badalna, `$set`.** Ek insaan ke liye chal jaata hai. Jab do log ek hi pal me save karte hain, to dono purani list se shuru karte hain, aur doosra pehle ka kaam mita deta hai.
