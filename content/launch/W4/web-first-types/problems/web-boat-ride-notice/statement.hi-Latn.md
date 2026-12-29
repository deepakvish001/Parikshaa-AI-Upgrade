**`notice.ts` ki teen galat values theek karo.** Ye us board ko data deta hai jo boat ride ka daam dikhata hai. Ek aadmi aur ek bag ka `₹55` hona chahiye, par page `₹4015` kehta hai. Iske liye TypeScript aana zaroori nahi: jo chahiye wo sab yahan hai.

Colon ke baad ka shabd naam ka **type** hai:

```ts
const seats: number = 4;
const river: string = "Ganga";
const full: boolean = true;
```

`number` yaani number, `string` yaani quotes me likha text, `boolean` yaani `true` ya `false`.

Jo value apne type se mel nahi khaati, uspar aisa error aata hai: `Type 'string' is not assignable to type 'number'`: yahan text hai, par number chahiye tha. Saath me file aur line likhi hoti hai.

Board par ye hona chahiye:

- Ek ride 40 rupaye ki hai aur ek bade bag ke 15 rupaye.
- Aaj koi ride nahi hai. Tab page `No rides today` kehta hai.

**Colon ke baad ke types sahi hain: unhe rehne do, sirf values badlo.** `notice.ts` me `any`, `as` ya `@ts-` comment mat lagao. `promise.ts` sirf dekhti hai ki types bane rahein; use kholna zaroori nahi.

**Example.** Ek aadmi bag ke saath `₹55` deta hai. Do log, dono ke paas ek-ek bag, `₹110` dete hain.
