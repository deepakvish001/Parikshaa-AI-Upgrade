## Do checks kaafi kyun nahi the

Proxy dekhta hai ki cookie hai, ye nahi ki kiski hai. Aur wo sirf un addresses ke liye chalta hai jo uske matcher me hain, aur `/api/drafts` unme nahi hai.

Layout deewar jaisa dikhta hai, par wo sirf ek frame hai. App Router me page alag se draw hota hai, aur layout bas tay karta hai ki use kahan rakhna hai. Jab layout `children` ko chhod deta hai, tab tak page chal chuka hota hai: uska result us data me ja sakta hai jo Next.js browser ko saath me bhejta hai. Page ka source dekho, draft wahin hai. Aur ek draft se doosre par jaane par layout dobara draw nahi hota.

Dono ye bhi poochte hain "koi signed in hai?". Sahi sawaal hai "kya ye draft tumhara hai?".

## Check data ke paas hona chahiye

Draft teen jagah chahiye: page, browser ke tab ke text ke liye `generateMetadata`, aur route handler. Har ek ka apna check ho, to kabhi na kabhi ek chhoot jaata hai. Aksar wo tab ka title hota hai, kyunki use koi page nahi samajhta.

Isliye ye kaam `findDraft` karta hai: wo poochta hai ki kaun signed in hai, aur sirf usi ka draft deta hai. Naye caller ko check apne aap mil jaata hai. `deleteDraft` bhi `findDraft` se hokar jaata hai: likhne ke darwaaze par wahi taala chahiye jo padhne ke darwaaze par hai.

[[code-tabs]]

## 404, 403 nahi

Saathi ke draft par `403` ka matlab hai: yahan kuch hai. Address me `mill-wall` jaisa naam ho to yahi ek khabar hai. Jab dono case me wahi `null` milta hai, to dono jawab apne aap ek jaise hote hain.

## Kaam par

Database ho to owner query me hi aata hai, `where id = … and reporter_id = …`, isliye doosre ki row program tak pahunchti hi nahi. Next.js aisi file ko data access layer kehta hai. Proxy ab bhi kaam ka hai, sign-in page tak jaldi pahunchane ke liye, par taale ki tarah kabhi nahi.
