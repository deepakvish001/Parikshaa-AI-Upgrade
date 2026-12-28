## Idea

TypeScript object ki shape dekhta hai, uske type ka naam nahi. Farm ko kisi ne nahi bataya ki wo ek `Stop` hai. Uske paas ek `place` hai jisme `village` aur `pin` hain, aur `Stop` bas itna hi maangta hai, isliye wo fit hai.

## Kadam dar kadam

**1. Error padho.** `Argument of type 'Farm' is not assignable to parameter of type 'Stop'` error `main.ts` me hai. Agli line batati hai ki kya chahiye: `Type 'Farm' is missing the following properties from type 'Stop': village, pin`. Farm ke paas ye hain, par ek kadam andar, `place` ke bheetar.

**2. Asli shape likho.** Andar wale object ko apna type do, aur use andar rakho:

```ts
type Place = { village: string; pin: string };
type Stop = { place: Place };
```

`main.ts` ke errors farm aur shop dono ke liye ek saath chale jaate hain. Ab khud `label` laal hota hai, kyunki `stop.village` ab wahan nahi hai.

**3. Shape ke peeche chalo.** `stop.place.village` ek text hai. Label ab dono tarah ke stop ke liye sahi hai.

**4. Gaon gino.** `Set` har value ko ek hi baar rakhta hai. Text me same shabd ek hi value hain, isliye label khud achhi key hai: usme naam bhi hai aur PIN bhi.

```ts
new Set(stops.map((stop) => label(stop))).size
```

## Aam galtiyan

- **`Set` me `stop.place` daalna.** Do objects ke shabd same hon tab bhi wo do objects hain. Monday ki ginti 5 aati.
- **Sirf gaon ka naam.** Thursday ko Rampur naam ki do jagah hain. PIN unhe alag karta hai.
- **Parameter me `Farm | Shop`.** Page chalta hai, par label ab farm aur shop ko jaanne laga. Kisi school garden ke paas `place` ho, tab bhi use label nahi milega. Utna hi maango jitna padhte ho.
- **`landmark` bhi maang lena.** Shop ke paas hai, farm ke paas nahi, isliye farm ab fit nahi hota.

## Poora solution

[[code-tabs]]
