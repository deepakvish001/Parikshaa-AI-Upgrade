Log ek doosre ko handloom fair ke kapdon ke links bhejte hain, jaise `/cloths?fibre=cotton`. Par page hamesha saaton kapde dikhata hai. Uske links sahi hain, bas page unpar dhyaan nahi deta.

`?` ke baad jo likha hai wo page ko `searchParams` me milta hai. Uska await karte hain, bilkul `params` ki tarah.

**`app/cloths/page.tsx` poora karo.**

- `/cloths?fibre=silk` sirf wo kapde dikhata hai jinka `fibre` theek `silk` hai. `tussar-silk` ka kapda unme nahi hai.
- Address me **kai** fibres ho sakte hain: `/cloths?fibre=silk&fibre=wool` dono tarah ke kapde dikhata hai. Order wahi rehta hai jo `getCloths()` ka hai.
- Fibre na ho, ya khaali ho (`/cloths?fibre=`), to saare kapde dikhte hain.
- Koi kapda na mile to page `No cloth found` kehta hai, aur koi list item nahi hota.
- "Fibres" menu me har chune hue fibre ke link par `aria-current="true"` hai. `All` link par wo tab hai jab koi fibre nahi chuna. Baaki links par `aria-current` hota hi nahi.
- Sahi kapde us HTML me pehle se hain jo server bhejta hai.

**Example.** `/cloths?fibre=silk&fibre=wool` par Bomkai saree, Bhujodi shawl aur Kanjeevaram saree dikhte hain. `Silk` aur `Wool` par nishaan hai. `/cloths?fibre=jute` par `No cloth found` likha hai.

Styles taiyaar hain: `aria-current` wala link neela ho jaata hai.
