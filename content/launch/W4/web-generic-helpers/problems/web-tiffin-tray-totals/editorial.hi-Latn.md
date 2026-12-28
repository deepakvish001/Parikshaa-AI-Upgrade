## Idea

Store ko pata nahi hona chahiye ki tiffin kya hai. Wo *koi* state sambhalta hai, aur `start` me jo type andar jaata hai, `read`, `change` aur `listen` usi type ki baat karte hain.

```ts
export function createStore<S>(start: S): Store<S>
```

Call par `S` kabhi nahi likhna padta: `createStore(START)` use `Order` bana deta hai. Phir `Partial<S>` aisa order hai jisme har field chhoda ja sakta hai. Isliye `{ rotis: 6 }` theek hai, `{ roti: 6 }` me ek field faaltu hai, aur `{ rotis: "6" }` ka type galat hai.

## Kadam dar kadam

**1. Naya object banao, phir compare karo.**

```ts
const next = { ...state, ...patch };
let changed = false;
for (const key in next) {
  if (next[key] !== state[key]) changed = true;
}
if (!changed) return;
```

Spread `start` ko waisa hi chhodta hai, isliye `Start again` ke paas wapas jaane ki jagah bachti hai. `next !== state` se kaam nahi chalega: naya object hamesha alag hota hai. Isi check se delivery wala niyam bhi rukta hai. Use jab bhi bataya jaata hai wo `change` bulata hai, aur doosri call kuch nahi badalti.

**2. Listeners ko `Set` me rakho.** Loop chalte hue koi ek hat bhi jaaye, to loop baaki sab tak pahunchta hai.

**3. Unhe abhi ki state batao.**

```ts
state = next;
for (const listener of listeners) listener(state);
```

Delivery wala niyam isi loop ke beech me store badalta hai. Wo andar wala badlaav sabko bata deta hai. Phir bahar wala loop bill tak aata hai, aur `state` tab tak nayi wali ho chuki hoti hai.

## Aam galtiyan

- **Array aur `splice`.** Hint khud ko hatata hai, agla listener uski jagah khisak aata hai, aur loop use laangh jaata hai. Pehla badlaav `4` tiffins ho, to delivery ke paise phir bhi lagte hain.
- **`listener(next)`.** Bill ko pehle free delivery ki khabar milti hai aur aakhir me purane daam ki.
- **`Object.assign(state, patch)`.** `state` wahi `start` object hai, isliye start wali value hi badal jaati hai.
- **State ke liye `any`.** `{ roti: 6 }` chal jaata hai, aur kisi ko samajh nahi aata ki bill kyun nahi badla.

## Poora solution

[[code-tabs]]
