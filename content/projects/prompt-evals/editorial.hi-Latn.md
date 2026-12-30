## Prompt bina compiler ka code hai

Prompt ki ek line badlo aur koi bhi jawab badal sakta hai, wo bhi jo kisi ne socha nahi. Padhne se ye dikhta nahi. Jaanne ka ek hi raasta hai: purane sawaal phir se poochho aur dekho. Ye tool ise sasta bana deta hai, taaki log shikayat se pehle dekhein, baad me nahi.

## Text se kam se kam maango

Model ek hi baat kai tareekon se kehta hai. Hubahu tulna code ya ek shabd ke liye sahi hai, aur poore vaakya ke liye galat. Isliye har case apna check chunta hai. Fee me number matter karta hai, aur wahan pehla number jaal hai: "For 2 terms the fee is 42,500." Jo program jawab padhta hai use sirf saaf JSON chahiye. Uske aage pyaar se likha "Here you are:" us program ko tod deta hai, isliye ye asli failure hai, chhoti baat nahi.

Value ko uske type ke saath milao. `"42500"` aur `42500` screen par ek jaise dikhte hain, aur agla program text me ek jodne lagta hai.

## Chaar jagah, chaar-chaar ke group nahi

Model ek baar me 4 call leta hai. Aasaan raasta hai cases ko 4 ke group me kaatna. Tab ek dheema jawab teen khaali jagah rok leta hai, aur poora run sabse dheeme jawabon ke jod jitna dheema ho jaata hai. Iske badle 4 kursi socho: jo uthe wo kursi line me agle ko de de.

Kursiyan server ki hain. Har run apni laaye to saath me button dabane wale do log 8 call bhejte hain, aur model dono ke liye darwaza band kar deta hai.

Ab jawab kisi bhi kram me aate hain. Har ek ko uske case ki jagah par rakho, warna report har run me badalti hai aur us par koi bharosa nahi karta.

## Teen nateeje, do nahi

"Galat hai" aur "pata nahi chal paya" alag khabar hain. Network ki gadbad ko galat jawab gino, to naye prompt par mausam ka ilzaam lagta hai. Case ko chhod do, to total asal se achha dikhta hai. Isliye `error` alag khada hai, apni wajah ke saath. Aur har case apni musibat khud pakadta hai, isliye ek kharab line se chaalis achhe result nahi khote.

## Total kahani chhupa leta hai

Dono run 20 me se 18 pass kar sakte hain aur phir bhi 4 cases me alag ho sakte hain. Case ke hisaab se, id se tulna karo, kyunki list badhti hai aur uska kram badalta hai. `worse` wali list log sabse pehle padhte hain: usme wo ek sawaal ho sakta hai jo kabhi galat nahi hona chahiye.
