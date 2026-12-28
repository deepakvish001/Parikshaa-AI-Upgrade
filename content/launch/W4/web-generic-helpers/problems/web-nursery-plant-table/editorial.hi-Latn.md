## Idea

`key: string` bahut khula hai. `"prise"` bhi string hai, aur page ka title bhi. Hame chahiye "row ke field naamon me se ek", aur TypeScript ke paas iske liye ek shabd hai:

```ts
export function sortBy<T>(rows: readonly T[], key: keyof T, order: Order): T[]
```

`Plant` ke liye `keyof T` hai `"name" | "height" | "price"`: ek union, jaise tum pehle narrow kar chuke ho. `Supply` ke liye wo `"item" | "kilos" | "cost"` hai. Rows `T` ko bharti hain, aur `T` tay karta hai ki kaunsi keys chalengi. Ab editor bhi tumhe sahi naam suggest kar sakta hai.

Isi se `a[key]` likhna bhi mumkin hota hai. Sirf string ho to TypeScript use rokta hai, kyunki use pata nahi ki wo field hai bhi ya nahi.

## Kadam dar kadam

**1. Copy karo, phir sort.** `[...rows].sort(…)` bulane wale ki list ko nahi chhedta, aur `readonly` list par `sort` hota bhi nahi.

**2. Dono fields ek baar padho.** `const x = a[key]` aur `const y = b[key]`. Barabar hon to jawab `0`. Tab JavaScript ka sort dono ko unke order me rakhta hai, aur do sold out plants bhi isi me aa jaate hain.

**3. Khaali fields ko order se pehle nipta lo.**

```ts
if (x == null) return 1;
if (y == null) return -1;
```

`1` ka matlab hai "`a` `b` ke baad jaayega". Ye lines `order` ko dekhti hi nahi, isliye sold out dono taraf aakhir me rehta hai. Do barabar ke nishaan wala `x == null` sirf `null` aur `undefined` par sach hota hai. TypeScript dono maangta hai: `T` koi bhi row ho sakti hai, aur kisi row me koi field chhoota ho sakta hai.

**4. Sign order se chuno.** `before` up ke liye `-1` hai aur down ke liye `1`. `<` do numbers ko number ki tarah aur do texts ko text ki tarah compare karta hai.

## Aam galtiyan

- **Sold out ke liye `if (!x)`.** `0` bhi falsy hai, isliye free Tulsi sold out plants ke beech pahunch jaati hai.
- **Text ki tarah compare karna.** `String(x)` ke saath `"120"` `"90"` se pehle aata hai, kyunki `1` `9` se pehle hai.
- **Up sort karke `reverse()`.** Isse sab kuch ulat jaata hai: sold out plants upar aa jaate hain, aur barabar wale jagah badal lete hain.
- **`key: any`.** Page chalta hai, aur galat likha field chupchaap nikal jaata hai.

## Poora solution

[[code-tabs]]
