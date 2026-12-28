## Do yaad-daasht

**Server** tokens ko tag `tokens` ke neeche rakhta hai, saari screens ke liye ek baar. Route me `revalidateTag("tokens", { expire: 0 })` unhe phenk deta hai. `"max"` ke saath wo sirf purane mark hote, aur sabse pehle poochhne wale ko ek baar aur purane milte. Yahan sabse pehle poochhne wala doctor ka hi page hai. `updateTag` bhi theek baithta, par wo sirf server actions me chalta hai, aur deewar wale button ko ek address chahiye.

**Browser** laaye hue pages rakhta hai, taaki link turant khule. Hamare button ke `fetch` ke baare me use kuch pata nahi. Jo server action `updateTag` ya `revalidatePath` call karta hai, wo apne jawab me hi khule page ko naya kar deta hai. Route handler ki call ke baad ye hume karna hai: `router.refresh()`.

## refresh kya karta hai

Wo server se current page ke wo hisse maangta hai jo wahan bante hain, aur unhe purane walon ke upar rakh deta hai. Browser ki apni state nahi chhedi jaati: likha hua note, page par jagah, khula menu. Jo pages usne yaad rakhe the unhe bhool jaata hai, isliye hall ki screen bhi nayi laayi jaati hai. `location.reload()` bhi naya token laata hai, par wo zero se shuru karta hai, aur note chala jaata hai.

Order maayne rakhta hai. Server ke bhoolne se pehle page maangega to use purana jawab milega.

## Kab ho gaya?

`router.refresh()` intezaar karne ke liye kuch nahi deta. Transition me React ko pata hota hai: naya page aane tak `working` true rehta hai. Isliye button naye token ke saath hi jaagta hai, ek pal bhi pehle nahi. Usi ek pal me kisi ki baari nikal gayi thi.

[[code-tabs]]
