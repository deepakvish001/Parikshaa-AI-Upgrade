## Dekhna aur hold karna, beech me kuch nahi

Jaal do line ke beech me hai: ek jo dekhti hai ki seat khaali hai ya nahi, aur ek jo hold banati hai. Shuru ke code me inke beech log khada hai, aur log disk ka intezaar karta hai. Agar aap pehle dekho, phir log likho, phir hold karo, to do requests ek doosre ke intezaar ke beech dekh leti hain. Dono ko seat khaali dikhti hai.

Isliye pehle log likho, uske baad hi dekho. Dekhne se hold tak koi intezaar nahi hona chahiye. Node me itna kaafi hai: ek waqt me code ka ek hi tukda chalta hai, aur doosri request sirf `await` par andar aa sakti hai. Python me har request ka apna thread hai, aur machine kisi bhi do line ke beech thread badal sakti hai. Wahan dekhne aur hold karne, dono ke charon taraf ek lock lagta hai.

## Hold ko ghadi khatam kare

Timer ki zaroorat nahi. Hold apna ant khud jaanta hai, `until`. Seat tab li hui hai jab uske kisi hold ka `until` di hui ghadi se aage ho. Ye sawaal ek hi jagah poochho, aur khaali list aur naye hold dono me wahi use karo, to dono kabhi alag baat nahi karenge. Timer ek doosra sach hota: wo der kar sakta hai, aur server restart hone par kho jaata hai.

## Bikna ek lamba hold nahi hai

Ek ghante baad hold khatam hai, par seat biki hui hai. Bikri sirf hold par likhoge to ghadi use wapas le legi. Biki hui seats ko alag rakho, aise set me jise ghadi nahi chhooti. Wo badle to likho. Server shuru ho to padho.

Do baar paise dena wahi hai jo phone karta hai jab pehla jawab raaste me kho jaaye. Isliye hold khatam hua ya nahi, ye dekhne se **pehle** dekho ki paise diye ja chuke hain ya nahi, aur wahi jawab phir do.

## Ek se zyada server ho to

Ye sab ek process me sahi hai. Do server hon to dono ke apne hold honge, aur dono A1 bech denge. Tab faisla ek saanjhi jagah jaana chahiye: aisa database jo ek seat ki ek hi row le, ya aisa store jo key tabhi likhe jab wo pehle se na ho.
