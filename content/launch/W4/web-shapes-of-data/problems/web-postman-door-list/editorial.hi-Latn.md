## Idea

`floor: number` har darwaaze ke liye floor ka vaada karta hai. Notebook ye vaada nibha nahi sakti. `floor?: number` likho, tab type wahi kehta hai jo sach hai: ek number, ya kuch nahi. Uske baad TypeScript har istemaal par poochhta hai: aur agar na ho to?

## Kadam dar kadam

**1. Data wala error padho.** `book.ts` me: `Property 'floor' is missing in type … but required in type 'Door'`. Data sahi hai, purane postman ko pata hi nahi tha. Isliye badalna type ko hai.

**2. Dono question mark lagao.**

```ts
floor?: number;
landmark?: string;
```

**3. Ab errors `where` me aa jaate hain.** `Argument of type 'number | undefined' is not assignable to parameter of type 'number'`. Seedhi baat: `floorWords` ko number chahiye, aur tum jo de rahe ho wo `undefined` ho sakta hai. Yahi wo line hai jo `Floor undefined.` chhaapti thi.

**4. Pehle poochho, phir use karo.** Test ke baad value seedha number hai, aur error chala jaata hai.

```ts
if (door.floor !== undefined) words.push(floorWords(door.floor));
```

**5. Jodo aur milao.** Jo baat maujood hai wo ek list me jaati hai. Khaali list ka matlab `Ask at the gate.`, warna sab ek space se jud jaate hain. Chaar alag case likhne se ye chhota hai.

Landmark ke liye `if (door.landmark)` sahi hai: `undefined` aur khaali text dono na hone ke barabar hain, aur dono false hain.

## Aam galtiyan

- **`if (door.floor)`.** Ye `0` par bhi false hai, aur ground floor kho jaata hai. Build ho jaata hai, isliye galti sirf page par dikhti hai.
- **`door.floor ?? 0`.** Ab bina floor wala darwaaza bhi `Ground floor.` kehta hai. Postman galat darwaaza khatkhataata hai.
- **`door.floor!`.** `!` compiler se kehta hai "mujhe pakka pata hai". Isse sudharta kuch nahi: `Floor undefined.` wapas aa jaata hai.

## Poora solution

[[code-tabs]]
