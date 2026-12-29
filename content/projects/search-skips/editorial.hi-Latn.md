## Ungliyon par gino

Page ke zyada tar bug ek se idhar-udhar hote hain, aur code ko ghoorne se kisi ko nahi milte. Paanch kitaab lo, ek page par do, aur har page ke liye likho ki kitni chhodni hain: 0, 2, 4. Yahi `(page - 1) * size` hai, pehle page ke liye bhi. Purane code me page 1 ke liye ek alag case tha. Jab kisi niyam ko sabse pehli value ke liye hi chhoot chahiye, to aksar niyam hi galat hota hai, aur chhoot use bas wahan chhupati hai jahan log pehle dekhte hain.

Page ki ginti bhi yahi abhyaas hai. Paanch kitaab ke teen page, chhe ke bhi teen. Upar ki taraf round karo. "Bhaag do aur ek jodo" paanch par sahi jawab deta hai, aur chhe par ek khaali chautha page.

## Barabar ka matlab kram nahi

"Price se lagao" un do kitaabon ke baare me kuch nahi kehta jo dono 60 ki hain. Database unhe kisi bhi kram me de sakta hai, aur agli baar doosre me: safai ke baad, naye index ke saath, doosre server par. Har page ek alag query hai, apne hi kram me se kaata hua. Isliye kitaab do page ke beech gir sakti hai, ya dono par aa sakti hai.

Lagane ki aakhri cheez aisi rakho jo har row me alag ho, jaise `id`. Tab sahi kram ek hi hai. Page ko apne code me dobara lagana der hai: us par kaun si kitaabein hain, ye pehle hi tay ho chuka.

## Jo dikhate ho wahi gino

List title aur writer dono me dhoondhti thi, ginti sirf title me. Kisi ne ek query me writer joda aur doosri bhool gaya. Shart ek baar likho aur dono me use karo, phir agla badlaav unhe alag nahi kar sakta.

## Logon ka likha text

Phone ek bada akshar aur ek space jod deta hai. Milane se pehle dono taraf ko ek roop me lao: jo likha gaya, aur jo table me hai. Sirf ek taraf karne se haal pehle se bhi bura hota hai.

`%` aur `_` LIKE ke andar apni ek chhoti bhasha hain. Query ka `?` text ko SQL banne se rokta hai, par in nishaanon ka matlab nahi hatata. Har ek ke aage ek escape nishaan lagao, aur khud escape nishaan ke aage bhi. Teeno ek hi baar me karo: ek ke baad ek karoge to baad wala kadam use bhi escape kar dega jo pehle wale ne abhi joda hai.
