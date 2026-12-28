## Idea

`a` true ho to `a && b` se `b` milta hai, warna **khud `a`** milta hai. `a` `false` ho to koi dikkat nahi: `false`, `null` aur `undefined` ke liye React kuch nahi banata. Par 0 ek number hai, aur numbers ko React dikhata hai. Isliye charity ke liye kuch na ho to `{toCharity && <p>…</p>}` shelf par ek akela `0` rakh deta hai.

Raasta ye hai ki left side sach me true ya false ho: `toCharity > 0`.

## Kadam dar kadam

**1. List se poocho ki wo kitni lambi hai.** `umbrellas.length > 0` batata hai ki wahan kuch latak raha hai ya nahi. Dono haal me kuch dikhana hai, isliye ye `? :` wala chunaav hai:

```jsx
{count > 0 ? (
  <>
    <p className="count">…</p>
    <UmbrellaList umbrellas={umbrellas} />
  </>
) : (
  <p className="none">No umbrellas today</p>
)}
```

Pehle jawab me do elements hain, isliye unke chaaron taraf fragment chahiye.

**2. Ek chhaata, kai chhaate.** Sirf shabd badalta hai:

```jsx
{count} {count === 1 ? "umbrella" : "umbrellas"} waiting
```

**3. Charity wali line.** Wo chunaav ke neeche aati hai, kyunki wo list par depend nahi karti:

```jsx
{toCharity > 0 && <p className="charity">For charity this week: {toCharity}</p>}
```

**4. Paanchon din dabao.** Thursday aur Friday ko charity ke liye 0 hai, Wednesday aur Friday ko list khaali hai.

## Aam galtiyan

- **`{toCharity && <p>…</p>}`.** Monday, Tuesday aur Wednesday theek hain. Thursday ko chhaaton ke neeche akela `0` dikhta hai.
- **`{umbrellas.length && …}`.** Wahi 0, doosri jagah se: Wednesday ko wo `No umbrellas today` ke upar aa jaata hai.
- **`if (!umbrellas)`.** Khaali list bhi list hai, aur har list true gini jaati hai. Isliye shelf khaali rail ke upar `0 umbrellas waiting` kehti hai.
- **Ek ke liye alag shabd nahi.** `1 umbrellas waiting` tab milta hai jab kisi ne Tuesday nahi dabaya.

## Poora solution

[[code-tabs]]
