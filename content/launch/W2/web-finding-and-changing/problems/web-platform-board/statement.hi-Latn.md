Rampur station ka board ek baar me ek train dikhata hai. Kuch kharab hai: sirf train ka number badalta hai. **`script.js` me function `showTrain(train)` poora karo** taaki poora board wahi train dikhaye jo use di gayi hai.

Kisi element ki ek `id` ho sakti hai, yaani aisa naam jo page par kisi aur element ka nahi hota. Board par aise chaar hain: `#number`, `#train-name`, `#time` aur `#platform`. `#` ka matlab hai "is id wala element", jaise CSS me.

`train` ek object hai, jaise `{ number: "51108", name: "Narmada Express", time: "14:20", platform: "4" }`.

- `#number` me `train.number` dikhta hai. Ye hissa tumhare liye likha hua hai. Ise padho, baaki isi tarah likhna hai.
- `#train-name` me `train.name` dikhta hai.
- `#time` me `train.time` dikhta hai.
- `#platform` me `train.platform` dikhta hai. Jab platform abhi pata na ho, `train.platform` `""` hota hai, aur `#platform` khaali hona chahiye. Tab board khud `--` bana deta hai.

Page par aur kuch nahi badalta. Upar station ki ghadi waisi hi rehti hai.

`page.js` tumhara function page khulne par bulata hai, aur phir har baar jab koi `Next train` dabata hai. Nayi train purani ki jagah leti hai.

**Example.** Page `Narmada Express`, `14:20`, platform `4` ke saath khulta hai. Ek baar dabane ke baad board par `Satpura Passenger`, `14:45`, platform `1` hota hai.
