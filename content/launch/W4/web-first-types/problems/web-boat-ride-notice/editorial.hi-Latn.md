## Idea

Type ek vaada hai value ke baare me, jo colon ke baad likha jaata hai. `ridePrice: number` ka vaada hai ki yahan number hoga. Par saath me value thi `"40"`, quotes ke saath, aur wo text hai. JavaScript is par chup rehta hai. TypeScript vaade ko value se milata hai aur us line par nishaan laga deta hai.

## Kadam dar kadam

**1. Error padho.** Pehla error `ridePrice` ki line par hai: `Type 'string' is not assignable to type 'number'`. Ise do hisson me padho. Kya rakha hai: ek `string`. Kya chahiye tha: ek `number`. "Not assignable" ka matlab bas itna hai ki "ye yahan nahi rakha ja sakta".

**2. Wahi galti page par dekho.** Do texts ho to `+` jodta nahi, chipka deta hai:

```ts
"40" + "15"; // "4015"
40 + 15;     // 55
```

Isliye dono daamon se quotes hata do.

**3. "no" ko asli na banao.** `ridesOn` ek `boolean` hai, isliye usme sirf `true` aur `false` aate hain. Aaj ride nahi hai, to `false`:

```ts
export const ridesOn: boolean = false;
```

Page `Rides are on` isliye keh raha tha ki wo poochta hai "kya ye sach hai?", aur JavaScript me har text jo khaali nahi hai, sach gina jaata hai. Text `"no"` bhi.

## Aam galtiyan

- **Value ke hisaab se shabd badal dena.** `ridePrice: string` likhne se wo line chup ho jaati hai, par ab `main.ts` me errors aate hain, kyunki use hisaab karna hai. Shabd sahi tha, value galat thi.
- **`Boolean("no")`.** Ye `boolean` hai, isliye types maan jaate hain. Par iski value `true` hai. Type batata hai ki value kis kism ki hai, ye nahi ki wo sahi hai.
- **Sirf ek daam theek karna.** `40 + "15"` ab bhi `4015` deta hai. Ek bhi text ho to `+` chipkane lagta hai.

## Poora solution

[[code-tabs]]
