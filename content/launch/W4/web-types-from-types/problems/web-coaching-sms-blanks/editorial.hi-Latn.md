## Idea

Template khud batata hai ki use kaunsi values chahiye. Type ye baat text se padh sakti hai, isliye kisi ko haath se doosri list nahi rakhni padti.

```ts
export type Blanks<T extends string> = T extends `${string}{${infer Name}}${infer Rest}` ? Name | Blanks<Rest> : never;
```

Ye ek sawaal hai jiske do jawab hain. Kya `T` aisa dikhta hai: "kuch bhi, `{`, ek naam, `}`, baaki"? Haan, to naam le lo aur baaki ke baare me wahi sawaal poochho. Nahi, to koi blank nahi bacha: `never`, jo union me kuch nahi jodta.

## Kadam dar kadam

**1. Ek text ke saath chalo.** `Test in {subject} on {day}` me pehli nazar ko `subject` milta hai aur ` on {day}` bachta hai. Doosri ko `day` milta hai aur khaali text bachta hai. Teesri ko kuch nahi milta. Sab milakar: `"subject" | "day"`. Jo naam do baar aata hai wo union me ek hi naam hai.

**2. Values ko template se baandho.**

```ts
export function fill<T extends string>(template: T, values: Record<Blanks<T>, string>): string
```

`T` text khud hona chahiye, `string` nahi. Isiliye `templates.ts` `as const` par khatam hota hai.

**3. Ek hi baar me bharo.**

```ts
return template.replace(/\{([a-z]+)\}/g, (blank, name) => given[name] || blank);
```

`replace` template par ek baar chalta hai aur jo usne daala use dobara nahi dekhta, isliye value `{time}` waisi hi rehti hai. `|| blank` khaali value par blank wapas rakh deta hai.

**4. `replace` me function kyun?** Doosra argument seedha text ho to `$&` ka matlab hota hai "jo mila". Function jo return karta hai wo jaisa hai waisa hi jaata hai.

## Aam galtiyan

- **Loop me ek ke baad ek value.** Naam me `{time}` likha ho to agla chakkar use bhi bhar deta hai.
- **`replace` me dhoondhne ke liye seedha text.** Wo sirf pehla badalta hai: "come before {time}" waisa hi rehta hai.
- **`given[name] ?? blank`.** Khaali text `null` nahi hai, isliye blank gayab ho jaata hai aur kisi ko pata nahi chalta.
- **`any`.** Page chalta hai, par galat spelling wala blank har parent tak pahunchta hai.

## Poora solution

[[code-tabs]]
