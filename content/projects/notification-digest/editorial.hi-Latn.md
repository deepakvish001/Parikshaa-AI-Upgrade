## Pal ek hi baar tay karo

Aap har minute har ruke hue event ko dekh kar poochh sakte ho: kya uska ghanta hai, kya quiet hai, kya urgent hai? Tab niyam har baar dekhne me bikhar jaata hai, aur jo ghadi 19:50 se seedha 20:10 par koode wo 20:00 chhod deti hai. Iske badle event aate hi ek number nikaalo: wo pal jab use jaana hai. Urgent event ka pal abhi hai. Baaki ka agla `hour`. Agar wo pal quiet ghanton me hai, to unke khatam hone par. Uske baad `tick` ek aasaan sawaal poochhta hai: ab tak kis-kis ka pal aa chuka?

Isse pasand badalna bhi sasta ho jaata hai. Jo abhi ruka hai uska number phir se nikaalo, aur kisi ko kuch pata hone ki zaroorat nahi.

## Ghante kisi jagah ke hote hain

Ghadi 1970 ke ek pal se ginti hai aur kisi desh ko nahi jaanti. "Shaam ke aath" India ki baat hai. Ghanta ya din poochhne se pehle 5 ghante 30 minute jodo, aur aakhir me ghata do. Server kisi aur zone me khada hai, isliye uska apna ghanta kisi kaam ka nahi. Aadhi raat ke paar ke quiet ghante din ke do tukde hain: der raat **ya** subah-subah, der raat **aur** subah-subah nahi.

## Pehle message pakka karo, phir bhejo

Line do tarah se fail hoti hai, aur aapki taraf se dono ek jaise dikhte hain. Haar maan lo to message kho sakta hai. Phir bhejo to do baar aa sakta hai. Raasta do hisson me hai. Aap koshish karte raho, aur gateway us `key` ko pehchanta hai jo wo dekh chuka.

Par key tabhi kaam aati hai jab uska matlab hamesha wahi shabd hon. Socho digest chala gaya, jawab kho gaya, aur ek naya event aata hai. Doosri koshish ke liye digest naya banaya to usme ek line aur hai. Purani key ke saath wo line gir jaati hai, nayi key ke saath pehli lines do baar aati hain. Isliye pehle message ko uski lines ke saath ek row me likho, aur uske events par nishaan lagao ki wo pack ho gaye. Phir wahi row bhejo, uske number ko key bana kar, jab tak pahunch na jaaye. Ise **outbox** kehte hain.

## Do likhne ka order

Row ko sent tabhi likho jab gateway ne jawab de diya ho. Ulta karo to dono ke beech ki rukawat message ko hamesha ke liye kho deti hai. Yahan ek baar zyada koshish karne se kuch nahi bigadta. Ek baar kam karne se bigadta hai.
