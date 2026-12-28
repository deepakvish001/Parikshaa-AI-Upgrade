## Idea

Poore `timing` se nahi, `timing` ke **andar** ke fields se baat karo. Wahi dot wala naam dono jagah chalta hai: filter me wo batata hai kahan dekhna hai, `$set` me ki kahan likhna hai.

[[code-tabs]]

## Dhundhna

`{ timing: { leaves, reaches } }` sahi lagta hai, aur Bus 4 ko dhundh bhi leta hai. Par wo **poora object** compare karta hai: wahi fields, wahi values, aur kuch nahi, aur **usi kram me**. Ek `note` hi kaafi hai ki bus chhoot jaaye. Jis timing me `reaches` pehle save hua, wo bhi chhoot jaati hai.

`"timing.leaves"` aur `"timing.reaches"` do alag conditions hain. Dono sach honi chahiye, aur koi nahi poochta ki wahan aur kya hai ya kis kram me hai.

## Badalna

`$set: { timing: { leaves } }` purane object ki jagah naya object rakh deta hai. Bus ke pahunchne ka time gaya, aur note bhi. `$set: { "timing.leaves": leaves }` ek kadam andar jaakar sirf ek field badalta hai.

## Kya aisi bus hai?

`updateOne` ke result me do numbers hote hain:

- `matchedCount`: filter ko kitne documents mile.
- `modifiedCount`: kitne sach me badal gaye.

Jab Bus 4 `07:10` par nikalti hai aur koi phir se `07:10` save karta hai, to pehla 1 hai aur doosra 0. Sawaal ye hai ki bus hai ya nahi, isliye jawab `matchedCount` deta hai.

## Aam galtiyan

- **Filter me poora object.** Saaf suthre data wale test me ye chal jaata hai, aur asli page par buses chhod deta hai, bina kisi error ke.
- **`upsert: true`.** Tab galat number se ek nayi bus ban jaati hai, jiska nikalne ka time to hai, par driver nahi.
