## Idea

Purana code har trip ke liye ek sawaal poochta hai, aur do aur uske conductor aur stop ke liye. 300 trips par ye database ke lagbhag 900 chakkar hain. Har chakkar chhota hai, par sab jud jaate hain. Ilaaj ye hai: **pehle ids jama karo, sabke liye ek baar poocho, aur hisse memory me jodo**. Tab calls ki ginti is par tikti hai ki kitni tarah ki cheezein chahiye (trips, sales, conductors, stops), is par nahi ki wo kitni hain.

Zyada mushkil doosra hissa hai: naya code jawab ka ek bhi field na badle. Purane loop ke har kone ko naye code me apni jagah milni chahiye.

## Ek-ek kadam

**1. Kaun kiska intezaar kare?** Pehle trips, unki ids ke liye. Sales aur conductors ko bas wahi chahiye, to dono saath jaa sakte hain. Stops aakhir me, kyunki kaunse stops chahiye ye sales hi batati hain.

```js
const [sales, people] = await Promise.all([salesOfTrips(tripIds), conductors(conductorIds)]);
```

**2. Har trip ko uski sales do.** Pehle har trip ke liye khaali list banao, phir sales baanto. Jis trip me kuch nahi bika, uski list khaali rehti hai aur wo report me bana rehta hai.

```js
const salesByTrip = new Map(trips.map((trip) => [trip.id, []]));
for (const sale of sales) salesByTrip.get(sale.tripId).push(sale);
```

**3. Id se naam.** `conductors(ids)` har record ek baar deta hai, apne order me, aur jo nahi mila use chhod deta hai. Isliye uska teesra record teesre trip ka ho, ye zaroori nahi. Id se naam wale `Map` ko isse fark nahi padta.

**4. Kone.** `??` naam na mile to id rakhta hai, aur id hi na ho to `null` rakhta hai. Har insaan ka jod uske pehle trip se shuru hota hai, aur `sort` barabar walon ko unke purane order me chhod deta hai. Isliye barabari me bhi jawab pehle jaisa hi aata hai.

Kaam par log is pareshani ko "N+1 queries" kehte hain. SQL me kai ids ek `IN (...)` me jaati hain, MongoDB me `$in` me.

## Aam galtiyan

- **Purane calls ke upar `Promise.all`.** Ab koi pichle ka intezaar nahi karta, to laptop par tez lagta hai. Store ko phir bhi ek-ek call milta hai, ab sab ek hi pal me.
- **Naam agli report ke liye variable me rakhna.** Pehli report sahi hai. Naam theek hone ke baad bhi purana naam aata rehta hai, jab tak server restart na ho.
- **Poore jod ka 1.5%.** 1500 paise ki do sales 23 + 23 = 46 deti hain, par 3000 ka 1.5% 45 hai. Pehle round karna aur pehle jodna, do alag jawab hain.
- **Naam se jodna.** Sunil Patil naam ke do log ek ho jaate hain, dono ka paisa milakar.

## Poora solution

[[code-tabs]]
