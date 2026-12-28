Trek ka page batata hai ki aur kisne booking ki hai. Trek ke baare me to turant pata hota hai, par office ko walkers ki sheet dhoondhne me der lagti hai, aur tab tak visitor khaali page dekhta hai. Aur checkbox abhi kuch nahi karta.

**`app/treks/[slug]/page.tsx` aur `components/company.tsx` poora karo.** Data `lib/club.ts` se aata hai, jo taiyaar hai.

- Trek ka naam aur line `3 days, meet at Sarola bridge` **turant** bheje jaate hain, jab office abhi dhoondh hi raha hota hai. Tab list ki jagah page kehta hai `Asking the office…`.
- Sheet mil jaaye to page `3 walkers` dikhata hai, aur har ek ka ek `<li>`: `Ritu Bisht from Sarola`.
- Checkbox **Only those who need a lift** tick ho to sirf wahi list me hain, aur ginti unki hai: `2 walkers`. Page dobara load nahi hota.
- Kisi ne booking nahi ki: `Nobody yet. Be the first.` Office sheet nahi de paaya (`walkersOf` fail hua): `The list is not here just now`. Baaki page waisa hi rehta hai.
- Phone numbers aur bimaariyan sirf leader ke liye hain. Wo kisi bhi roop me browser tak nahi pahunchne chahiye.

`GET /visit?path=/treks/chandni-pass` dikhata hai ki office ke dhoondhte waqt visitor ke paas kya hai (`first`) aur uske baad kya aata hai (`later`).
