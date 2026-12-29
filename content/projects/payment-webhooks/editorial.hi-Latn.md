## Pehle bytes jaancho, phir padho

Webhook bhi baaki sab jaisi hi ek request hai: jise address mil jaaye wo bhej sakta hai. Signature sabit karta hai ki bhejne wala secret jaanta hai. Wo theek us text par bana hai jo gateway ne bheja. Agar aap JSON padh kar use dobara likho aur us par signature banao, to ek space ya alag tareeke se likha ek Hindi akshar signature badal deta hai, aur sachcha event lauta diya jaata hai. Isliye `raw` par signature banao, isse pehle ki koi use chhuye. Milane ke liye wahi function lo jo secrets ke liye bana hai: pehla farak kahin bhi ho, wo utna hi samay leta hai.

## Likhna hi sawaal ho

Seedha code poochhta hai "kya main is event ko jaanta hoon?", aur nahi to receipt bhejta hai aur row likhta hai. Sawaal aur row ke beech ek dheema message hai. Ek event ki das copy ek hi pal me poochhti hain, sabko "nahi" sunai deta hai, aur das receipt nikal jaati hain.

Ise ulta karo. Event ki id par `UNIQUE` ka niyam lagao aur pehle row likho, database se ye keh kar ki id pehle se ho to chhod de. Likhna batata hai ki kitni row badli. Das copy me se ek row badalti hai, aur wahi receipt bhejti hai. Baaki nau `seen` keh deti hain. Lock ki zaroorat nahi, aur restart ke baad bhi ye sahi hai, kyunki iski yaad khud ledger hai.

## Ledger me sirf jodte hain

Aap har payment ki ek row rakh kar har event par uska state badal sakte the. Tab jo refund pehle aaya uske paas badalne ko row hi nahi, aur har kram ke liye alag niyam chahiye. Ledger me har event ek row hai jo kabhi nahi badalti. Kitna aaya ye ek jod hai, kitna lautaya ye ek jod hai, aur state in dono se nikalta hai. Jod ko kram se farak nahi padta.

Paisa poore paise me rakho. Rupaye ka hissa floating number me rakhna ek chhoti galti hai jo bade total ka intezaar kar rahi hai.

## Kya abhi bhi khula hai

Server row ke baad aur receipt se pehle band ho jaaye, to wo receipt kabhi nahi jaati. Iska aam ilaaj **outbox** hai: "ye receipt bhejo" ko usi transaction me ek row ki tarah likho, aur ek worker jo baaki hain unhe bheje. Tab crash ke baad message do baar ja sakta hai, par khota nahi. Network par "theek ek baar" kisi design me muft nahi milta: aap chunte ho ki do galtiyon me se kiske saath reh sakte ho.
