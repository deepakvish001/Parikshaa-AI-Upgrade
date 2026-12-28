Suthra Ironing do parchiyan rakhta hai: customer jaisa bundle laaya tha, aur bill. Bill banate hi pehli parchi kharab ho jaati hai. **Back by evening** ko do-teen baar tick karo aur rates ko chadhte dekho. **`bundle.ts` ko aise theek karo ki usme kuch bhi us bundle ko na badle jo use mila hai.** Baaki files fixed hain.

`readonly` se compiler tumhari taraf se nazar rakhta hai. Field ke aage iska matlab hai: padho, badlo mat. List ke type ke aage iska matlab hai: is list par na `sort`, na `push`, na koi naya item.

```ts
type Book = { readonly title: string };
function show(books: readonly Book[]): void { … }
```

1. `Piece` ke har field ko `readonly` banao, aur `express`, `dearestFirst` aur `total` teeno `readonly Piece[]` lein.
2. Ab compiler har wo line dikhata hai jo bundle ko badalti hai. Wahan nayi values bana kar do.

- `express` wahi pieces deta hai, har rate `3` rupaye zyada.
- `dearestFirst` sabse oonchi rate pehle rakhta hai. Barabar rates usi kram me rehte hain jisme aaye the.
- `total` pehle se sahi hai, bas uska type badalna hai.

`promise.ts` sirf ye jaanchta hai ki tumhare `readonly` shabd lage hain. `any`, `as` ya `@ts-` comment `bundle.ts` me mat lagao.

**Example.** Mrs Bedi ki parchi `Shirt × 5 at ₹8` se shuru hoti hai aur waisi hi rehti hai. Unka bill `Cotton saree × 2 at ₹30` se shuru hota hai, total `₹156`. Back by evening par `₹198`.
