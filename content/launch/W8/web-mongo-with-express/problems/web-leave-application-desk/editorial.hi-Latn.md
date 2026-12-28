## Type karne se pehle plan

Routes chhe hain, par faisle sirf teen:

1. **Kaun si application "maujood" hai?** Jo delete nahi hui. Ye condition har filter me jaati hai, isliye uska ek naam hai: `here(id)`.
2. **Use ab bhi kaun badal sakta hai?** `PATCH` aur decision ka rule ek hi hai: sirf jab tak wo `waiting` hai. Isliye dono ka function bhi ek hai.
3. **Har jawab kaisa dikhta hai?** `shown` JSON banata hai aur `fail` error banata hai.

[[code-tabs]]

## Do teachers, ek pal

Is task ka dil `changeWaiting` hai. Condition `state: "waiting"` **update ke filter ke andar** hai. Database ek document ko ek hi kadam me badalta hai, isliye sirf pehle faisle ko wo waiting milta hai. Doosre ko kuch nahi milta.

"Kuch nahi mila" ke do matlab hain: faisla ho chuka (`409`) ya hai hi nahi (`404`). Ek aur read dono me fark bata deta hai. Wo update ke baad aata hai aur sirf shabd chunta hai, isliye kuch bigaad nahi sakta.

`PATCH` likhne se pehle padhta zaroor hai, taaki `to` ko `from` se compare kare. Ye safe hai, kyunki koi bhi route `from` ko kabhi nahi badalta.

## List

Chhe maango, paanch bhejo. Chhathi aa gayi to agla page hai. Page `after` se chhote `_id` se aage badhta hai, isliye beech me aayi application kuch nahi khiskati.

## Aam galtiyan

- **`findOne`, phir `if`, phir `updateOne`.** Saare teachers `waiting` padhte hain, aur sabko `200` milta hai. Aakhri wala jeet jaata hai, aur kisi ko pata nahi chalta.
- **Delete ki gayi applications ko ek jagah bhool jaana.** List sahi hai, par teacher ab bhi use grant kar sakte hain jo hai hi nahi.
- **Page bhara ho to hamesha `next`.** Theek paanch bachi hon to app ek khaali page maangta hai.
- **Kuch na mile to hamesha ek hi jawab.** Jo id kisi ki nahi, wo `404` hai, `409` nahi.

## Samay bache to

Bolo ki aap aur kya jodte: teachers ke liye login, ye check ki `2026-02-30` jaisa din hota bhi hai, aur list ke liye `roll` aur `_id` par index.
