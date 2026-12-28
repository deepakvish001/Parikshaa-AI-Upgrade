## Idea

Table ko matlab nahi ki loan ya player kya hai. Wo rows ko aage deti hai: `rowKey` ko, `show` ko, `onChoose` ko. Isliye row ki type ek khaali jagah ban jaati hai, `Row`, jise har use bharta hai. TypeScript use `rows` se padhta hai, aur uske baad har column aur har function ko us row me fit hona padta hai.

## Kadam dar kadam

**1. Batao ki column kya ho sakta hai.**

```tsx
export type Column<Row> =
  | { head: string; field: keyof Row; show?: never }
  | { head: string; show: (row: Row) => ReactNode; field?: never };
```

`keyof Row` row ki asli keys ki list hai, isliye `thign` refuse hota hai. `never` kyun? Uske bina dono wala object bhi fit ho jaata: TypeScript use dono taraf ke fields lene deta hai. `show?: never` kehta hai ki ye field ho hi nahi sakta.

**2. Props me ek hi `Row` rakho.** `rows: readonly Row[]`, `rowKey: (row: Row) => Key`, `onChoose?: (row: Row) => void`. Kisi use ko type likhni nahi padti.

**3. Field ko bina jaane padho.** `row[column.field]` kisi bhi type ka ho sakta hai, isliye run time par poochho. `null` ban jaata hai `–`, baaki sab `String(value)`. `0` rehta hai `0`, kyunki hum `null` poochhte hain, "khaali" nahi.

**4. Copy ko sort karo, `null` ko alag rakho.**

```tsx
if (x === null || y === null) return Number(x === null) - Number(y === null);
return sign * compare(x, y);
```

`sign` sirf doosri line ko ulta karta hai, isliye `null` dono taraf last rehta hai. Barabar rows 0 deti hain, aur `sort` unhe order me chhod deta hai.

**5. Sort yaad rakho, rows nahi.** State me field aur direction hai. Sorted rows har draw par nikalti hain, isliye naya house turant dikhta hai.

## Aam galtiyan

- **`rows: readonly any[]`.** Page chalta hai, par galat likha field aur galat field padhne wala `onChoose` bhi pass ho jaate hain.
- **`key={index}`.** Rows khisakti hain aur ticks wahin reh jaate hain.
- **Poore jawab ko ulta karna.** Tab descending me `null` sabse pehle aata hai.
- **State me sorted rows.** Wo pehle draw ki rows hain; filter se kuch nahi badalta.

## Poora solution

[[code-tabs]]
