## Ek store, do darwaaze

Page aur API ek hi list tak pahunchne ke do raaste hain, isliye dono `lib/store.ts` se jaate hain. Koi bhi apne alag items nahi rakhta.

## Form

Form ka `action` ek function ho sakta hai. `app/actions.ts` ke upar `"use server"` hone se browser ko uska code nahi milta, sirf use call karne ka raasta milta hai. Function `FormData` se fields padhta hai, trim karta hai, aur koi khaali ho to ruk jaata hai. Ye check server par hi hona chahiye: form bina page ke bhi koi bhej sakta hai.

Item rakhne ke baad browser ka page abhi bhi purana hai. `revalidatePath("/")` batata hai ki home page purana ho gaya, aur action ka apna jawab nayi list saath le aata hai. Isliye page dobara load nahi hota.

## Route

Body JSON na ho to `request.json()` error throw karta hai. Use catch karke `null` bana do, to wo usi check me aa jaata hai jisme missing field aata hai, aur bhejne wale ko `400` milta hai jo batata hai ki kya chahiye. `location` ke saath `201` batata hai ki kuch naya bana hai, aur kahan.

[[code-tabs]]
