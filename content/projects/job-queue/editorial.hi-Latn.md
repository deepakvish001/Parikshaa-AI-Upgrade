## Dekhna aur nishaan lagana ek hi saans me

Pehla khayal do kadam ka hai: sabse achhi waiting job dhoondho, phir us par taken likho. Dono ke beech database kisi aur ko jawab deta hai. Paanch printer ko wahi bundle milta hai, paanchon nishaan lagate hain, aur wo paanch baar nikalta hai.

Aapke program ka lock ye gap ek server ke liye band karta hai. Database ise sabke liye band kar sakta hai. Ek `UPDATE` jiske andar hi khoj ho, aur jo `RETURNING` se row lauta de, ek hi kadam hai: doosre ko job taken milti hai aur use agli milti hai.

## Udhaar, tohfa nahi

Bina bijli wala printer koi message nahi bhejta. Isliye job di nahi jaati, sirf 30 second ke liye udhaar milti hai. Kuch sunai na de to wo kisi aur ko jaati hai.

Iski ek keemat hai, aur use saaf bolna achha hai. Dheema worker shayad abhi bhi print kar raha ho jab agla shuru karta hai. Queue uska haath nahi rok sakti, par uski report mana kar sakti hai: `done` sirf usi ka ginta hai jiske paas job abhi hai. Isiliye job aisi honi chahiye ki do baar ho jaane se bhi kam nuksaan ho.

## Kisi ko jaagna nahi padta

Lease khatam karne wala timer nahi chahiye. `until` likh do, aur har request pehle un sabko samet de jinka samay poora hua. Restart ke baad bhi ye chalta hai, kyunki samay table me hai, kisi soye hue function me nahi. Fail hone ke baad ka rukna bhi aisa hi hai: bas ek pal jiske baad job li jaa sakti hai.

## Rukna badhta kyun jaata hai

Printer me kaagaz nahi hai to turant phir koshish phir fail hogi, aur aisi sau job sabko bekaar kaam me lagaye rakhti hain. 10, 20, 40, 80 second duniya ko theek hone ka samay dete hain.

Kuch job kabhi theek nahi hoti. Kharab photo wala bundle har printer ko rok deta hai. Isliye koshish tab ginni chahiye jab job *li* jaaye, tab nahi jab koi fail bataye, kyunki sabse buri job wahi hain jinke baad koi kuch nahi batata. Paanch ke baad wo dead list me jaati hai, jahan insaan use dekh sakta hai.

## State ek hi jagah rahe

Jo memory me hai wo restart par chala jaata hai. Tab job printer ke paas hai aur server ko pata hi nahi. Sab ek table me ho to phir shuru hone ke liye alag code nahi chahiye.
