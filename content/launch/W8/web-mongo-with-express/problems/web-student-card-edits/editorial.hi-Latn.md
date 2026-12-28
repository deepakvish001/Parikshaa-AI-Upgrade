## Idea

Request ki body bhejne wale ki hai. Document ke fields aapke hain. Isliye poori body ko kabhi database me mat le jao: likh kar rakho ki kaun se fields badal sakte hain, aur body me se theek wahi chuno. Ise **allow list** kehte hain. Kal ka naya field apne aap safe hai, kyunki use kisi ne list me daala hi nahi.

[[code-tabs]]

Chune hue fields ke saath `$set` sirf unhi ko badalta hai. Jo bheja nahi gaya uska naam hi nahi aata, isliye wo waisa hi rehta hai. Khaali object ke saath `$set` kisi ke kaam ka nahi, isiliye "badalne ko kuch nahi" par `400` database se poochhne se pehle hi de dete hain.

## Chala gaya, par rakha hua hai

Soft delete document hatane ki jagah ek date likh deta hai. Ye ek chhota sa update hai, par iski keemat hai: ab se **har** query ko in students ko chhodna padega. Condition ko ek chhote function me rakho, yahan `here(id)`, aur har jagah wahi lagao. Jo ek jagah ise bhool gayi, student wahin se wapas aa jaate hain.

Condition update ke filter ke andar hai, isliye dhundhna aur likhna ek hi kadam hai. Doosra `DELETE` kisi se match nahi karta. Wo `404` deta hai, aur pehli date bani rehti hai.

Wahi phone number dobara bheja jaaye to kuch modify nahi hota, par student maujood hai. Isliye sawaal hai "koi mila?", kabhi "koi modify hua?" nahi.

## Aam galtiyan

- **`{ $set: req.body }`.** `feesPaid`, `role`, yahan tak ki `leftOn` bhi koi bhi set kar sakta hai. Body me koi doosra `_id` ho to database mana kar deta hai, aur jawab `500` hota hai.
- **Poora document badal dena.** Naam, class aur baaki sab chala jaata hai.
- **`deleteOne`.** Jawab sahi dikhte hain, par office ka card gaya.
- **Sirf lists me chhupana.** Seedhi id wala `PATCH` us student ko bhi badal deta hai jo pichhle saal chale gaye.
