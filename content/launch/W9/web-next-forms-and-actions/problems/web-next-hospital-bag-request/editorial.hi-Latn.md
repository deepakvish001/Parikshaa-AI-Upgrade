## Do requests ek hi kab hoti hain

Words se nahi. Ek hospital din me do baar 4 bags maang sakta hai. Do baar bhejna tab ek hi hai jab wo **ek hi bhare hue form** se aaya ho. Isliye form ko khulte waqt key milti hai, aur use jitni baar bhi bhejo wahi key jaati hai: double click, phone ka repeat, reload. Payment services bhi aise hi chalti hain, ek header ke saath jiska naam aksar `idempotency-key` hota hai.

## Key page ke saath janm leti hai

Page me `crypto.randomUUID()` sahi lagta hai, aur developer ki machine par hota bhi hai, kyunki wahan har visit par page banta hai. Build ki hui site me jis page me kuch dynamic nahi, wo **ek hi baar** banta hai. Tab saare hospitals ki ek hi key hoti hai, aur doosre ko pehle ki request dikhti hai. `export const dynamic = "force-dynamic"` se page har visit par banta hai; page me `await connection()` bhi yahi kehta hai.

## Faisla ek hi jagah ho

"Key dhoondho, phir likho" me dono ke beech khaali jagah hai. Ek hi pal ki paanch requests, sab dhoondhti hain, kisi ko kuch nahi milta, aur sab likhti hain. Pehle kaun aaya, ye sirf store tay kar sakta hai, jaise database me unique index karta hai. Isliye hum seedha likhte hain. `SameKeyError` aaye to koi pehle aa chuka, aur hum uski request dete hain. Koi aur error ho to use aage throw karte hain: disk bhar jaana repeat nahi hai.

## Action

`redirect` throw karta hai, isliye wo har `try` ke bahar hai. Yahan `requestBags` ka apna `try` hai, aur action me koi nahi.

[[code-tabs]]

## Aur disabled button?

Wo ab bhi achha hai, kyunki wo batata hai ki kuch chal raha hai. Par wo ek hi browser me rehta hai, aur key har jagah kaam karti hai.
