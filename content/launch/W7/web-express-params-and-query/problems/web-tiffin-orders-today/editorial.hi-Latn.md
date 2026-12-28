## Idea

`/orders/:id` ka matlab "id wala address" nahi hai. Matlab hai "`/orders/` aur uske baad ek aur tukda, chahe jo ho". `today` bhi ek tukda hai, isliye `/orders/today` isme fit hota hai, aur `req.params.id` ban jaata hai `"today"`. Express routes ko file me upar se neeche dekhta hai, aur jo pehla route fit ho kar jawab de, request usi ki hai. Isliye pakka shabd param wale route ke **upar** hona chahiye.

## Ek-ek kadam

**1. Dono naye routes `/orders/:id` ke upar likho.** Uske neeche un tak request pahunchti hi nahi, kyunki `:id` pehle hi `400` de chuka hota hai.

**2. Filter karo.** `filter` usi kram me nayi list deta hai, aur kuch fit na ho to khaali list. "Aaj kya banana hai?" ka sachcha jawab yahi hai: kuch nahi, `[]`, `200` ke saath.

**3. Din route ke andar poochho.** Route ka code har request par chalta hai, isliye `today()` har baar poochha jaata hai.

## Aam galtiyan

- **Ek route upar, ek neeche.** `/orders/today` chalta hai, aur `/orders/pending` ab bhi mana hota hai. Har pakke shabd ki jagah param ke upar hai.
- **File ke upar `const day = today()`.** Wo line ek hi baar chalti hai, server start hote waqt. Agli subah cook ko kal ke orders dikhte hain.
- **`/orders/:id` se digits wala check hata dena.** Galti check ki thi hi nahi, routes ki jagah ki thi. Uske bina `/orders/tomorrow` ka jawab "No such order" ho jaata hai, aur galat address chhup jaata hai.
- **Khaali list par `404`.** Address maujood hai, aur sawaal ka jawab mil gaya.

## Poora solution

[[code-tabs]]

Kram wahin maayne rakhta hai jahan do routes ek hi address me fit hon. `/orders` kabhi `/orders/today` me fit nahi hota, isliye wo kahin bhi ho sakta hai.
