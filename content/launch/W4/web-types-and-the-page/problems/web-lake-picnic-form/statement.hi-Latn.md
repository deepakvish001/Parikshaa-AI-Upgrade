Biology class lake par ja rahi hai, aur sab ek form bharte hain. **`form.ts` me `listen` ko sahi karo**: wo form padhta hai aur `showSlip` ko ek `Slip` deta hai. Baaki files fixed hain. Pehle `slip.ts` kholo.

Form me names hain `name`, `guest`, `bring` (ek hi name wale chaar boxes) aur `bus`.

| Form me | Slip par |
|---|---|
| Your name | naam, aas-paas ke spaces ke bina |
| Guest `Pooja` hai | `Guest: Pooja` |
| Guest khaali hai, ya sirf spaces | `Comes alone` |
| Fruit aur Frisbee tick hain | `Brings 2: Fruit, Frisbee` |
| Koi box tick nahi | `Brings nothing` |
| Bus tick hai, ya nahi | `Seat on the bus` ya `Finds their own way` |

- Slip tab badalti hai jab form bheja jaata hai, button se ya Enter se. Page khula rehna chahiye.
- Form dobara bheja jaaye to slip sirf naye jawab dikhati hai.

**Types sahi baithne chahiye.** Jo file milti hai usme ek type error hai, par galtiyan ek se zyada: page ko chala kar bhi dekho. Error ko chup mat karao: `any` nahi, `as` nahi, `@ts-` comment nahi, aur value ke baad `!` nahi.

**Example.** Sirf naam `Kiran Toppo` ho to slip kehti hai `Kiran Toppo`, `Comes alone`, `Brings nothing`, `Finds their own way`.
