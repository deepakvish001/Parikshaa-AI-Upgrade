Canteen ke page par button pehle kuch poochhta hai, page ke andar hi, `window.confirm` se nahi. **`ask.ts` me `ask` likho**, naam ek aur bulane ke do tareeke:

- `ask(question)` deta hai `Promise<boolean>`. Buttons hain `Yes` aur `No`.
- `ask(question, choices)` deta hai `Promise<string | null>`. Har choice ka ek button, phir `Close`, jo `null` deta hai.

`main.ts` har jawab ko uske pakke type ke saath use karta hai, isliye dono calls ka ek mila-jula type wahan error hai. `rules.ts` me aisi lines hain jo types ko rokni chahiye, har ek `@ts-expect-error` ke neeche; koi line nikal jaaye to Submit pass nahi hota. `ask.ts` me na `any`, na `as`.

**Panel**

- `#ask` me `role="dialog"` wala element rakho. Wo sawaal dikhata hai, aur uska accessible name bhi wahi sawaal hai.
- Khulte hi focus pehle button par hota hai. Koi bhi jawab panel ko hata deta hai, aur focus us button par lautta hai jisne poochha tha.
- Uske andar `Escape` se `false` ya `null` milta hai.
- Doosra sawaal pehle khule hue ko band karta hai, jaise `Escape` karta hai. Doosre jawab ke baad focus us button par jaata hai jisne doosri baar poochha.
- Choices ki list khaali ho to panel nahi khulta: jawab turant `null` hai.

**Example.** **Cancel lunch**, phir `Yes`: slip par `Cancel lunch: yes`. **Change dish**, phir `Curd rice`: `Dish: CURD RICE`. `Close` ke baad: `Dish: nothing chosen`.
