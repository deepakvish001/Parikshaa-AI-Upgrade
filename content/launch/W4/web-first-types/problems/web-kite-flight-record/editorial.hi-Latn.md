## Idea

`[string, number]` pakki jagahon wali list hai: pehle text, doosra number, uske baad kuch nahi. Ise tuple kehte hain. Jo function ek saath do cheezein deta hai, uske liye ye theek baithta hai. TypeScript seedhe `return` se tuple ka andaaza kabhi nahi lagata, isliye tumhe likhna padta hai.

## Kadam dar kadam

**1. `main.ts` ka error padho.** `Argument of type 'string | number' is not assignable to parameter of type 'number'`. Page ko wahan minutes chahiye, aur tumhara function bas itna vaada karta hai: "kahin ek text ya number". Isliye vaada likho:

```ts
export function longest(flights: [string, number][]): [string, number] {
```

**2. Naye error ke peeche chalo.** Ab wo tumhare apne `return` par hai: `Type 'number' is not assignable to type 'string'`. Dono items ulte kram me hain. Isi wajah se board udaane wale ka naam `75` bata raha tha.

```ts
return [flyer, minutes];
```

**3. `split` ke saath bhi yahi karo.** `[number, number]` likhte hi compiler kehta hai `Source has 1 element(s) but target requires 2`. Bache hue minutes chhoot gaye the, aur page `undefined` chhaap raha tha.

```ts
return [Math.floor(minutes / 60), minutes % 60];
```

**4. Bina udaan wala din.** Loop ek baar bhi nahi chalta, isliye function apni pehli values hi deta hai. Udaane wale ko `"Nobody"` se shuru karo.

## Aam galtiyan

- **Do numbers ke kram ke liye type par bharosa.** `[number, number]` ghante aur minute me fark nahi kar sakta. Sahi kram khud rakho, aur page dekho.
- **Ghanton ke liye `Math.round`.** 115 minutes 2 ghante aur 55 minutes ban jaate. Poore ghante hamesha neeche ki taraf liye jaate hain.
- **Comparison me `>=`.** Tab baad ki utni hi lambi udaan record chheen leti.
- **`as [string, number]`.** Ye compiler ki baat ke saamne tumhari zubaan hai. Wahi type function ke brackets ke baad likho to uski jaanch hoti hai.

## Poora solution

[[code-tabs]]
