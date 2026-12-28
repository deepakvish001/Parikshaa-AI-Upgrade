## Idea

Dukaan ke naam do jagah rehte the: `rates.ts` me, aur haath se likhe hue `slip.ts` me. Naya sirf ek ko rakha gaya. Ilaaj ye nahi ki unhe dobara dhyaan se likho. Baat ek baar likho, data ke roop me, aur type TypeScript ko usi se padhne do.

## Kadam dar kadam

**1. Object se uske naam.**

```ts
export type Garment = keyof typeof rates;
```

Ise daayein se padho. `typeof rates` us object ki type hai: ek `shirt` number ke saath, ek `saree` number ke saath, aur aage bhi aise hi. `keyof` us type se naam nikaalta hai. Kal ka naya kapda `rates` me aate hi `Garment` me bhi hoga.

**2. List se uske naam.** Texts ki saadi list ki type `string[]` hai, kyunki usme koi bhi ek aur text push kar sakta hai. `as const` kehta hai ki ye list kabhi nahi badlegi, isliye TypeScript har text yaad rakhta hai.

```ts
export const services = ["wash", "iron", "wash and iron"] as const;
export type Service = (typeof services)[number];
```

`[number]` poochhta hai: is list ki kisi bhi jagah par kya milega? Teen naamon me se ek.

**3. Ek piece ka daam.** `rates[garment]` ab hamesha number hai, kyunki `Garment` hamesha `rates` ka hi naam hai. 15 ka aadha 7.5 hai, isliye ek shirt 8 me iron hoti hai.

**4. Rows.** Bina pieces wali lines hatao, phir amount nikaalo. Jaanch `pieces` par hai: chaar muft rumaal bhi chaar cheezein hain jo lautani hain.

## Aam galtiyan

- **Amount `0` wali rows hata dena.** Muft rumaal slip se gayab, aur shayad dukaan se bhi.
- **Poori line ka aadha karna.** Tab teen shirts ka iron 23 ka padta hai. Niyam ek piece par hai: 3 guna 8, yaani 24.
- **Paanchon kapde dobara likh dena.** Aaj wo sahi hai. Pichhli sardi ki list bhi pichhli sardi me sahi thi.
- **`as const` bhoolna.** `Service` `string` ban jaata hai, aur `dry-clean` bhi nikal jaata hai.
- **Kapde ke liye `any`.** Errors chale jaate hain, aur galat likha `swetter` phir `₹NaN` chhaapta hai.

## Poora solution

[[code-tabs]]
