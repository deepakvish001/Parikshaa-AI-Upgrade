## Idea

Jo page net se kuch maangta hai, wo teen me se ek haalat me hota hai: ruka hua hai, mana ho gaya, ya jawab mil gaya. In teeno ko ek type me likho. Har shape me sirf wahi hai jo us haalat me sach hai, aur khaali jawab bhi jawab hai.

## Kadam dar kadam

**1. Dekho ki purana type kya nahi keh sakta.** Pehla error hai `'step' does not exist in type 'State'`. Code "failed" kehna chahta hai, aur type ke paas uska shabd hi nahi. Isiliye Rampur Ghat hamesha ghoomta rehta hai.

**2. Teeno shapes likho.**

```ts
export type State =
  | { step: "waiting"; jetty: string }
  | { step: "failed"; jetty: string }
  | { step: "done"; jetty: string; ferries: Ferry[] };
```

`ferries` sirf ek shape me hai. Isliye list aane se pehle koi use padh nahi sakta, aur koi ferries wala failed state bana nahi sakta. `proof.ts` bilkul yahi jaanchta hai.

**3. `view` `step` poochta hai.** List ki length sirf `done` ka sawaal hai. Wahan ferry na hona aur seat khaali na hona do alag jawab hain: Moti Ghat par do ferries hain, dono bhari hui.

**4. `load` me har ant ka ek raasta hai.** Pehle waiting state dikhao. Phir `try` done state deta hai aur `catch` failed state.

## Aam galtiyan

- **Khaali list ko failure samajhna.** Sona Ghat ne jawab diya. Aaj wahan ferry nahi hai, aur ye khabar hai, error nahi.
- **Jod `0` ko "ferry nahi" samajhna.** Moti Ghat ke log dono bhari ferries dekhna chahte hain. List ko jaancho, jod ko nahi.
- **`catch` jo sirf console me likhta hai.** Insaan waiting card hi dekhta rehta hai jab tak haar na maan le.
- **`ferries: any`.** Build ho jaata hai, par `ferry.seat` jaisi chhoti galti bhi build ho jaati, aur page `NaN` kehta.

## Poora solution

[[code-tabs]]
