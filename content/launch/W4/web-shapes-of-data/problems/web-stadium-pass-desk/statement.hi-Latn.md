Cricket ground par chaar log pass lene aaye hain. Pass ke teen types haath se copy hue the, aur ab aapas me mel nahi khaate, isliye har front `undefined` se shuru hota hai. **`passes.ts` theek karo: chaaron types, phir functions `front` aur `join`.** Type `Gate` aur function `back` sahi hain.

`interface` ek object ki shape batata hai, jaise `type` batata hai. Ek se doosra ban sakta hai:

```ts
interface Vehicle { wheels: number }
interface Truck extends Vehicle { load: number }
interface Boat { sails: number }
type Both = Truck & Boat;
```

`Truck` me `wheels` bhi hai aur `load` bhi. `A & B` me dono ke fields ek saath hain; `A | B` dono me se sirf ek hai.

| Type | Fields |
|---|---|
| `Pass` | `name`, ek text, aur `gate`, ek `Gate` |
| `StaffPass` | `Pass` ka sab kuch, aur `duty`, ek text |
| `PressPass` | `Pass` ka sab kuch, aur `paper`, ek text |
| `BothPass` | `StaffPass` ka sab kuch aur `PressPass` ka sab kuch |

- `front(pass)` deta hai `Anjali Rao, North gate`.
- `join(staff, press)` ek naya pass banata hai jisme dono ke fields hain. Gate alag hon to **staff** pass ka gate rehta hai.

`name` aur `gate` ek hi baar likho, `Pass` me. `promise.ts` chaaron types jaanchta hai. `passes.ts` me `any`, `as` ya `@ts-` comment mat lagao.

**Example.** Saturday ko aakhri pass par `Vikram Solanki, North gate` hai, neeche `Duty: scoreboard, paper: Nagar Samachar`.
