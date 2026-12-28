## Idea

Purani type ek thaila thi: har fact ho bhi sakta tha aur nahi bhi. `start` km bhool gaya, type ne hone diya, aur `undefined + 4` ban gaya `NaN`. Achhi type me galat ride aa hi nahi sakti. Hum har state ke liye ek shape likhte hain, sirf un facts ke saath jo us state me hote hain. `kind` ka shabd shapes ko alag karta hai.

## Kadam dar kadam

**1. States likho.** Teen states me trip ke facts ek jaise hain, isliye unhe ek hi baar naam dete hain.

```ts
type Trip = { from: string; km: number; minutes: number };
export type Ride = { kind: "free" } | ({ kind: "riding" } & Trip) // and two more
```

Ab free auto me padhne ko koi `fare` nahi hai, aur bina `km` ki ride wahin error hai jahan wo banti hai.

**2. Actions bhi waise hi likho.** Yahan `type` wo shabd hai jo unhe alag karta hai. `case "drive"` ke andar TypeScript ko pata hai ki `action.km` hai aur number hai.

**3. Har case me state poochho.**

```ts
case "drive":
  return ride.kind === "riding" ? { ...ride, km: ride.km + action.km } : ride;
```

Ye sawaal do kaam karta hai. Ye table ka rule hai, aur iske baad `ride.km` pata hai. Spread naya object banata hai, isliye rakhi hui ride waisi hi rehti hai.

**4. Kuch na ho to `ride` hi wapas do.** Page dono ko `===` se milata hai. Wahi object matlab "kuch nahi hua", aur koi step nahi rakha jaata.

**5. `default` mat likho.** Function `Ride` dene ka vaada karta hai. Tum ek case bhool jao, ya kisi din saatwa action jodo, to function ka koi raasta bina `return` ke khatam hota hai. TypeScript ye bata deta hai. `default: return ride` ke saath wo button bas kuch nahi karta.

## Aam galtiyan

- **Copy se pehle `ride.km += action.km`.** Rakhi hui ride bhi badal jaati hai, isliye `Undo` galat number par jaata hai.
- **Kuch na hone par `{ ...ride }`.** Dikhta wahi hai, par object doosra hai, aur `Undo` ko khaali steps milte hain.
- **`minutes: action.minutes`.** Pehle halt ke liye sahi; doosra halt pehle ko mita deta hai.
- **`action: any`.** Errors gaye, aur madad bhi gayi: `action.kms` bhi pass ho jaata.

## Poora solution

[[code-tabs]]
