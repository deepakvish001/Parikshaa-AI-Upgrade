## Pages purane kyun the

`/` ya `/slots` par aisa kuch nahi hai jo poochhne wale par depend kare. Isliye Next.js dono ko ek baar, build ke time banata hai, aur uske baad wahi HTML deta rehta hai. Ye tez hai, aur jab tak bookings na badlein tab tak sahi bhi. `addBooking` data badalta hai, bane hue pages nahi. Kisi ko batana padta hai ki wo purane ho gaye, aur ye baat action hi jaanta hai.

`revalidatePath("/slots")` us path ka bana hua page phenk deta hai. Agli visit par wo naya banta hai. Ye ek hi page ki baat karta hai, isliye home page ko apni alag line chahiye. Har badlav ke baad poochho: **ye kaunse pages par dikhta hai?** `revalidatePath("/", "layout")` se root layout ke neeche ka har page naya hota hai: ye bhi sahi hai, par badi site ke liye zyada kaam hai.

## Phir aage badho

`redirect("/slots")` browser ko list par bhejta hai. Server action ke jawab me naya page saath hi aata hai, isliye kuch bhi shuru se load nahi hota.

`redirect` apna kaam throw karke karta hai. Isse do baatein nikalti hain:

- Uske baad kuch nahi chalta. `revalidatePath` pehle aata hai.
- Aas-paas ka `catch` use pakad leta hai, aur insaan wahin reh jaata hai. `try` ke andar sirf wo line rakho jo fail ho sakti hai, aur `redirect` uske baad.

[[code-tabs]]
