## Idea

Shelf aur jawab ek hi array ke do roop hain. Array hamara nahi hai: wo prop ban kar aaya, aur page use aage bhi istemaal karta hai. Isliye jawab ke liye naya array banate hain aur diye hue ko chhedte nahi. `filter` naya array banata hai. `sort` nahi banata: wo usi array ki entries ko hilata hai jis par use chalaya.

## Kadam dar kadam

**1. Pehle chuno, phir sort karo.**

```jsx
const cheap = books
  .filter((book) => book.price <= limit)
  .sort((a, b) => a.price - b.price);
```

`filter` ke baad hamare haath me apna array hai, aur use sort karne se kisi ka nuksaan nahi. Filter karne ko kuch na ho to pehle copy banao: `[...books].sort(…)`.

**2. Barabar daam.** Godan aur Gitanjali ka farak 0 hai. Tab `sort` unhe usi order me chhodta hai jo pehle tha, yaani shelf ke order me.

**3. Khaali jawab.** Length poochho aur text ya list me se ek chuno:

```jsx
{cheap.length === 0 ? (
  <p className="none">No book at this price</p>
) : (
  <ul id="cheap">…</ul>
)}
```

## Aam galtiyan

- **`books.sort(…).filter(…)`.** Shelf bhi daam ke order me aa jaati hai.
- **Wahi sort neeche JSX me.** Shelf usse pehle ban jaati hai, isliye pehli nazar me sab sahi hai. Koi bhi button dabao, aur shelf galat order me aati hai.
- **`<=` ki jagah `<`.** ₹90 tak me ₹90 wali book bhi aati hai.
- **Mehngi pehle, phir `reverse()`.** Isse barabar daam wali books bhi ulat jaati hain.

## Poora solution

[[code-tabs]]
