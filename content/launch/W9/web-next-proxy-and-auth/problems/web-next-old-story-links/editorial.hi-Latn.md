## Site ke aage ek file

`proxy.ts` `app` folder ke bagal me rehti hai. Next.js page dhoondhne se pehle iska function call karta hai, isliye ye un addresses ka jawab bhi de sakta hai jinka koi page hai hi nahi. Version 15 tak is file ka naam `middleware.ts` tha. Version 16 ne naam badal diya, aur zyadatar articles me abhi bhi purana naam milta hai.

## Redirect ya rewrite

**Redirect** browser ko diya gaya jawab hai: wahan jaakar dobara maango. Address bar badal jaata hai. Status na do to `NextResponse.redirect` `307` bhejta hai, aur `307` ka matlab hai "abhi ke liye". `308` par browser aur search engine naya address yaad rakhte hain. Yahan wahi sahi hai, lekin galat `308` wapas lena mushkil hai, kyunki browser use rakh lete hain.

**Rewrite** server ke andar hota hai. Browser ne `/mela` maanga, use mela ka page mila, aur lamba address use kabhi pata nahi chalta.

## Kahan galti hoti hai

`pathname` me query nahi hoti. Naya address sirf usi se banao to `?from=chat` gayab, aur desk nahi gin sakta ki readers kahan se aaye. Koi error nahi dikhta.

`startsWith("/news")` `/newsletter` ko bhi pakad leta hai, aur wo page chupchaap gayab ho jaata hai. Aakhir ka slash, `/news/`, use path ka ek poora hissa banata hai.

Header do tarah ke jawab par lagna hai. `rewrite` aur `next` dono ek response dete hain, isliye pehle response chuno, phir header ek hi jagah, ek hi baar lagao.

[[code-tabs]]

## Asli projects me

Jo shift kabhi nahi badalte, wo aam taur par `next.config.ts` ke `redirects` me likhe jaate hain, jahan koi code nahi chalta. Proxy un shifts ke liye hai jinme har request par faisla karna ho.
