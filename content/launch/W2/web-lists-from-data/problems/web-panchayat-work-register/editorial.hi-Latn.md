## Idea

Table aur total dono do cheezon se bante hain: data aur chuna hua year. Isliye ek function likho, `render`, jo dono ko **shuru se dobara** banaye. Wo kabhi nahi poochhta ki page par pehle kya tha.

## Kadam-kadam

**1. Kaam chuno.** Date ek text hai jo year se shuru hota hai:

```js
const chosen = WORKS.filter((work) => work.date.startsWith(year.value));
```

**2. Paisa likho.** `toLocaleString` ko Indian commas aate hain, bas locale ka naam do:

```js
`₹${amount.toLocaleString("en-IN")}`
```

**3. Date likho.** `new Date("2026-08-05")` UTC ki aadhi raat hai. Use likhte waqt bhi `timeZone: "UTC"` bolo. Iske bina New York me baithe insaan ko `4 Aug 2026` dikhta hai.

**4. Jodo aur banao.** `sum` `render` ke andar 0 se shuru hota hai. `replaceChildren` purani rows hata kar nayi rakh deta hai. 2024 ki list khaali hai, isliye rows chali jaati hain aur jod 0 rehta hai. Sirf note ke liye alag jaanch chahiye.

**5. Do jagah bulao.** Ek baar shuru me, aur ek baar select ke `change` listener me.

## Aam galtiyan

- **Paise ke liye `"en-US"`.** Isse `₹125,000` aata hai. Locale do hi nahi, to jawab dekhne wale ki machine par nirbhar hai.
- **`sum` function ke bahar.** 2026 ke baad 2023 me `₹3,30,350` dikhta hai, kyunki purana `₹2,70,350` abhi bhi usme hai.
- **Ek date, do time zone.** India ki aadhi raat par UTC me abhi pichhli shaam hai. Ek me padho aur doosre me likho, to 5 August ban jaata hai `4 Aug 2026`.
- **Naam ke liye `innerHTML`.** Browser `<lane 4>` ko tag samajh leta hai, aur sirf `Drain covers` bachta hai. `textContent` har akshar rakhta hai.

## Poora solution

[[code-tabs]]
