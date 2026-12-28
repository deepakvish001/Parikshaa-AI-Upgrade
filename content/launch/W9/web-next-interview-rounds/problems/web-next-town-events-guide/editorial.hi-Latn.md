## Pehle padho aur poocho

Strong candidate pehle paanch minute type nahi karta. Wo brief do baar padhta hai, data wali file kholta hai, aur do cheezein dekhta hai: file time ke order me nahi hai, aur Tekdi me koi event nahi hai. Dono baatein brief me kisi wajah se hain.

Achhe sawaal: kya koi event khatam ho chuka ho sakta hai, aur tab use hatna chahiye? Kya do events ka slug ek ho sakta hai? Yahan zaroori baatein brief me hain, isliye apna assumption bolkar batao aur aage badho.

## Phir ek raasta, pehle patla sa

Ek raasta shuru se end tak chalao: plain links wala home page, event ka page, wapas aane ka link. Das minute me tumhare paas dikhane layak site hai. Uske baad ward pages, phir edge cases.

Do cheezein do jagah chahiye: time ka order aur list. Unhe ek file me rakho, `components/event-list.tsx`. Wajah bhi batao: desk order badalna chahe to ek hi jagah badlega.

## Log kahan marks khote hain

**Anjaan ward.** `xyz` se filter karo to list khaali aati hai, aur page khushi se kehta hai "No events in xyz yet", status 200 ke saath. Search engines phir use rakh lete hain. Khaali ward aur anjaan ward do alag cases hain: pehle ward dhoondho, aur na mile to `notFound()` call karo. `generateMetadata` bhi yahi dhoondhta hai, isliye wahan bhi dhyan rakhna hai.

**Marked link.** Ek page se doosre page jaate waqt layout dobara draw nahi hota. Isliye mark wahan server par nahi nikal sakta: `WardNav` ek chhota client component hai jo `usePathname()` padhta hai. Aur poora address compare karo. Har address `/` se shuru hota hai, isliye `startsWith` har page par `All events` ko mark kar deta hai.

**Ek din ke andar ka order.** Sirf date se sort karo to sahi lagta hai, kyunki din sahi hain. Date aur time ko saath me compare karo. `2027-01-16 09:00` jaise likhe hon to wo text ki tarah bhi sahi sort hote hain.

[[code-tabs]]

## End me kya bolna hai

Batao ki kya test kiya: khaali ward, galat address, phone ki chaudai. Phir batao ki ek ghanta aur mile to kya aayega: `generateStaticParams`, taaki saare pages build ke time hi taiyaar hon; jo events ho chuke hain; share kiye hue links ke liye description aur picture. Asli projects me teams aksar ` | Nadipur Today` wala hissa layout me `title.template` me rakhti hain, aur har page sirf apne shabd deta hai.
