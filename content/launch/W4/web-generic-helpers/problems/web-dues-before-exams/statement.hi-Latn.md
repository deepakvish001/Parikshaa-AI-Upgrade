**`dues.ts` me `late` aur `leftToPay` likho.** Ye student ke library fines aur hostel bills sambhalte hain. Dono me `due`, `amount` aur `paid` hote hain. Baaki files fixed hain.

Item par baaki paisa `amount` me se `paid` ghatakar milta hai, aur `0` se neeche kabhi nahi jaata.

- `late(items, today)` wo items deta hai jo `today` se **pehle** due the aur jin par abhi kuch baaki hai. Jiska due aaj hi hai wo late nahi hai. Sabse purana `due` pehle aata hai, aur ek hi din wale list ke order me rehte hain.
- `leftToPay(items)` un sab ka baaki paisa jodkar deta hai, late ho ya nahi; khaali list par `0`.

**Types sahi baithne chahiye.** `late` items wapas deta hai, isliye fine apne `shelf` ke saath fine hi rehna chahiye. Wo har wo item leta hai jisme kam se kam ye teen fields hon (generic constraint). `leftToPay` sirf ek number deta hai: use **apne type parameter ke bina** likho, yaani naam ke baad `< >` nahi.

`rules.ts` me aisi calls hain jinhe types ko rokna hai, har ek `@ts-expect-error` ke neeche. Tumhari types ne kisi ko jaane diya to wo comment khud error ban jaata hai, aur Submit fail hota hai. `dues.ts` me `any` ya `as` mat lagao.

**Example.** 10 March ko do books late hain, pehle `Basic Thermodynamics, shelf T-41: ₹40`, aur `Mess, February, room 214: ₹900`. Late now: `₹970`. 2 March ko kuch late nahi.
