**`app/cloths/page.tsx` poora karo taaki `/cloths?fibre=cotton` jaise links kapdon ki list filter karein.** Abhi page hamesha saaton dikhata hai. `?` ke baad jo likha hai wo page ko `searchParams` me milta hai; `params` ki tarah uska await karte hain.

- `/cloths?fibre=silk` sirf wo kapde dikhata hai jinka `fibre` theek `silk` hai. `tussar-silk` wala unme nahi hai.
- Address me **kai** fibres ho sakte hain: `/cloths?fibre=silk&fibre=wool` dono tarah ke dikhata hai. Order `getCloths()` wala hi rehta hai.
- Fibre na ho, ya khaali ho (`/cloths?fibre=`), to saare kapde dikhte hain.
- Koi kapda na mile to page `No cloth found` kehta hai, aur koi list item nahi.
- "Fibres" menu me har chune fibre ke link par `aria-current="true"` hai. Koi fibre na chuna ho to `All` link par. Baaki links par `aria-current` nahi.
- Sahi kapde server ke bheje HTML me pehle se hain.

**Example.** `/cloths?fibre=silk&fibre=wool` par Bomkai saree, Bhujodi shawl aur Kanjeevaram saree dikhte hain; `Silk` aur `Wool` par nishaan hai. `/cloths?fibre=jute` par `No cloth found` likha hai.

Styles taiyaar hain: `aria-current` wala link neela ho jaata hai.
