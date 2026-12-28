## Idea

Page ko do tareekon se bataya ja sakta hai. "Pehli 20 chhod do" upar se ginta hai, aur upar wali jagah khisakti rehti hai: teacher ne nayi entry likhi, to har purani entry ek jagah neeche chali jaati hai, aur page 1 ki aakhri entry page 2 par phir aa jaati hai. "Is entry se purani" nahi khisakta. Isiliye app ek **id** wapas bhejta hai, page number nahi.

[[code-tabs]]

`ObjectId` us samay se shuru hota hai jab wo bana, isliye sabse nayi entry ka `_id` sabse bada hota hai. (Do servers ek hi second me likhein to unki ids ka kram koi bhi ho sakta hai; diary ka kaam isse chal jaata hai.) Hum usi par bade se chhote sort karte hain, aur agla page wo sab hai jo hamari bheji aakhri id se **chhota** hai. `_id` par database ka index hota hi hai, isliye page 50 bhi page 1 jitna tez hai. `skip` ko pehle ki saari entries paar karke jaana padta.

## Kya aur bhi hai?

Page ko jitni chahiye, usse ek entry zyada maango. Wo aa gayi to agla page hai; use bhejte nahi, bas dekh lete hain. Kharcha na ke barabar, aur doosri query nahi lagti.

## Filter apne haath se

`{}` se shuru karo aur sirf wahi daalo jo aaya hai. Har value ek hi text hai, kyunki do baar aaye hisse ko hum mana kar dete hain: Express uski list bana deta hai, aur filter me list ka matlab kuch aur hota hai.

## Aam galtiyan

- **Page bhara hai to `next` de dena.** Agar theek 4 entries bachi hain aur `limit` 4 hai, to parent scroll karte hain aur khaali page milta hai.
- **Seedha `{ cls, subject }`.** Jo hissa bheja nahi gaya wo `undefined` hai. Driver use `null` bana kar bhejta hai, aur kisi entry ka subject `null` nahi hai: list khaali.
- **Poora `req.query` hi filter.** Tab `from=sms` un entries ko dhundhta hai jinme `from` field ho, aur kya search hoga ye bhejne wala tay karta hai.
- **`$lt` ki jagah `$gt`.** Sabse nayi pehle ho to aage badhna matlab chhoti ids ki taraf jaana. Aur `$lte` aakhri entry phir bhej deta hai.
