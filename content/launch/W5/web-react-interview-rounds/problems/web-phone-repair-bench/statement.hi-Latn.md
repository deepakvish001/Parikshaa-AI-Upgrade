Is repair shop me har phone chaar me se kisi ek list ka card hai, par abhi kuch hilta nahi. **`board.tsx`, `job-card.tsx` aur `moves.ts` me board ko chalta karo** (ye khaali hai, chaaho to use karo). Baaki files fixed hain. Markup, ids, classes aur buttons ke naam waise hi rakho. Mouse se kheenchna nahi hai.

**Handle se move karna**

- Space, Enter ya click phone ko uthata hai; wahi dobara karo to rakh deta hai. Jab tak wo haath me hai, uske card par class `held` bhi hoti hai, aur uske handle par `aria-pressed="true"`, warna `"false"`.
- Uthaya hua phone wahin dikhta hai jahan wo rakha jaayega, aur counts bhi saath badalte hain.
- ArrowUp aur ArrowDown use ek jagah khiskate hain. ArrowLeft aur ArrowRight use us taraf ki sabse paas wali list me le jaate hain jisme jagah ho. Uska abhi ka place number wahi rehta hai, ya list utni lambi na ho to wo aakhir me aata hai. Jaane ki jagah na ho to kuch nahi hota.
- Escape use wahin wapas rakhta hai jahan se uthaya tha.
- Jab tak ek phone haath me hai, baaki har button aur field `disabled` hai.
- Focus poore samay uske handle par rehta hai, aur baad me bhi.

**Buttons**

- **Send on** phone ko jagah wali agli list me sabse aakhir me rakhta hai aur uske handle par focus karta hai.
- **Undo** ek baar me ek move wapas leta hai, aakhri wala pehle: phone apni purani list aur purani jagah par lautta hai. Uthane se rakhne tak ek move hai, ya ek bhi nahi agar wo phir apni purani jagah par hai. Send on bhi ek hai.
- Focus Undo par hi rehta hai. Koi move na bache to wo `disabled` hota hai, aur usi phone ke handle par focus jaata hai.
- **Add job** phone ko Received me sabse aakhir me rakhta hai, naam ke aas-paas ke spaces ke bina, phir field khaali karke us par focus karta hai. Naam na ho to `#form-error` kehta hai `Write a name first`. Ek hi naam dobara aa sakta hai. Jodna move nahi hai: Undo us phone ko wahin rehne deta hai.

**`#line` kya kehti hai**

- Arrow ke baad: `Asha's phone: On the bench, place 1 of 3`, jab us list me ab 3 phones hain.
- Warna pehle ye aata hai: `Picked up. Asha's phone: …`, `Put down.` (Send on ke liye bhi), `Put back.`, `Undone.` ya `Added.`

Type error ke saath Submit pass nahi hota.

**Example.** Meena ka phone uthao, ArrowRight, ArrowUp, Space dabao: `Put down. Meena's phone: On the bench, place 2 of 3`. Bench ab full hai: ArrowRight Joseph ke phone ko Received se Waiting for a part me le jaata hai.
