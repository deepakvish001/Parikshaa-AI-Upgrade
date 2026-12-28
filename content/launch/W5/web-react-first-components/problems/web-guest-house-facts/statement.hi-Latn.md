Deodar guest house apni jaankari ek card par dikhata hai. Card ek `<dl>` hai jisme do columns hain: har `<dt>` ek label hai, aur uske baad ka `<dd>` baaki baat batata hai. Card file `guest-house.jsx` me hai, aur `<dl>` ke beech me wo tumhara component lagata hai. **`stay-times.jsx` me `StayTimes` ko aisa banao ki wo teeno jaankari de, har ek card ke do columns me.** Baaki files fixed hain.

Teeno jaankari, isi kram me:

| `<dt>` | `<dd>` |
|---|---|
| `Check-in` | `From 12 noon` |
| `Check-out` | `By 10 am` |
| `Breakfast` | `7 am to 9 am, on the roof` |

Component ek hi cheez return karta hai. `return` ke baad do tags saath-saath likho to build nahi hota, isliye starter me unke bahar `<div>` hai. Par ab `<dl>` ke andar wo `<div>` khud ek cheez hai, aur columns toot jaate hain.

Iske liye JSX me bina naam ke tags ka ek joda hai: shuru me `<>` aur ant me `</>`. Wo kai tags ko ek saath rakhta hai aur page par apna koi tag nahi lagata.

Laptop par bhi aur phone par bhi, card ke paancho labels ek hi baayein kinaare se shuru hote hain, aur paancho texts bhi.

**Example.** `From 12 noon`, `Check-in` ke daayein hai, theek `6, all facing the valley` ke neeche.
