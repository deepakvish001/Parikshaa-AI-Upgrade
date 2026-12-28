## Idea

Function ko bundle khud milta hai, uski copy nahi. Wo us list ko sort kare ya koi rate badle, to jiske paas bhi wo bundle hai use badlaav dikhega. `readonly` is vaade ko, "main ise sirf padhunga", aisi cheez bana deta hai jise compiler jaanchta hai.

## Kadam dar kadam

**1. Pehla error padho.** `main.ts` me: `Argument of type 'readonly Piece[]' is not assignable to parameter of type 'Piece[]'`. Bundles aisi lists hain jinhe koi badal nahi sakta, aur `express` ye vaada nahi karta ki unhe chhedega nahi.

**2. Vaada likho.** `readonly` teeno fields ke aage lagao, aur teeno functions me list ke aage bhi. Ab errors unhi lines par aate hain jinki galti hai:

- `Cannot assign to 'rate' because it is a read-only property`
- `Property 'sort' does not exist on type 'readonly Piece[]'`

**3. `express` me naye pieces.** `map` nayi list banata hai, aur spread har piece ke liye naya object:

```ts
return pieces.map((piece) => ({ ...piece, rate: piece.rate + 3 }));
```

**4. `dearestFirst` me nayi list.** Pehle copy, phir copy ko sort. Andar ke objects saanjhe reh sakte hain, kyunki unhe koi badalta nahi.

```ts
return [...pieces].sort((a, b) => b.rate - a.rate);
```

## Aam galtiyan

- **Sirf list ki copy.** `[...pieces]` nayi list hai, par andar wahi purane objects hain. Wahan rate badlo to customer ki parchi bhi badal jaati hai. Fields par laga `readonly` theek isi se bachata hai.
- **`Object.assign(piece, …)`.** Ye purane piece me hi likh deta hai, aur compiler ko pata nahi chalta. `readonly` us likhne ko rokta hai jo `=` se hota hai, object badalne ke har tareeke ko nahi.
- **Chhote se bade me sort, phir `reverse()`.** Lungi aur Shirt ka rate barabar hai, aur dono jagah badal lete hain.
- **Rates ko text ki tarah milana.** Tab `8`, `30` se pehle aa jaata hai.

## Poora solution

[[code-tabs]]
