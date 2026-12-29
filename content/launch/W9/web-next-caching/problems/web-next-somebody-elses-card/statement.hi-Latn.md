**Donor card page theek karo jo logon ko ek doosre ke card dikhata hai.** Use tez karne ke liye cache kiya gaya, aur ab Asha ko "Card of Ravi" dikh sakta hai. Chaar files tumhari: `app/card/page.tsx`, `lib/card.ts`, `lib/who.ts` aur `app/api/card/route.ts`. Jaise chaho badlo. Page ke texts wahi rahenge.

Ise theek karo. Chaar files tumhari hain: `app/card/page.tsx`, `lib/card.ts`, `lib/who.ts` aur `app/api/card/route.ts`. Inhe jaise chaho badlo. Page ke texts wahi rehte hain.

- **Har koi sirf apna card dekhta hai**, cookie `camp-key` ki key se. Ye tab bhi sahi rahe jab bahut log ek hi pal me aayein. Key na ho, ya aisi ho jo kisi ki nahi, to page `Nobody has entered` kehta hai.
- **Ek insaan ka data kahin nahi rakha jaata.** Har visit register se card padhti hai. Nurse donation jode to agli baar card kholne par wo gina hua hota hai.
- **Agle camps sabke liye ek hain.** Wo rakhe rehte hain: ek baar padhne ke baad koi visit unhe dobara nahi padhti.
- **`GET /api/card`** app ko wahi card JSON me deta hai, jaise `{"name": "Asha", "group": "B+", "times": 3}`. Server aur phone ke beech ke caches use store na karein: `cache-control` me `no-store` hota hai. Card na ho to jawab `401` aur `{"error": "…"}` hai.

`/api/reads` ginta hai ki camps kitni baar padhe gaye. `/enter` par tum Asha ya Ravi bante ho.

**Example.** `/card` par teen visits ke baad, Asha, Ravi aur phir Asha, `/api/reads` `{"camps": 1}` deta hai, aur kisi ne doosre ka naam nahi dekha.
