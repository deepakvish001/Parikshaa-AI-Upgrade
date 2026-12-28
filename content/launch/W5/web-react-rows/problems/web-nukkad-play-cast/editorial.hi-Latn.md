## Idea

JSX elements ka array dikha sakta hai. Isliye page ki list ek hi kadam me banti hai: data ka array lo aur har entry ko ek element me badlo. `map` yahi karta hai. Chaar entries se chaar lines, chhe se chhe, aur ginna tumhe kabhi nahi padta.

## Kadam dar kadam

**1. Khaali cast pehle.** Tab poster par aur kuch nahi hona chahiye, isliye wahin se laut jao:

```jsx
if (cast.length === 0) {
  return <p>Cast not decided yet</p>;
}
```

**2. Har entry ki ek line.** Curly brackets ke andar seedha JavaScript hai, aur `map` `li` elements ka array wapas deta hai:

```jsx
{cast.map((entry) => (
  <li key={entry.id}>
    <b>{entry.part}</b>: {entry.actor}
  </li>
))}
```

Arrow ke baad round bracket hai, isliye `li` return hota hai. Wahan curly bracket lagaya to `return` khud likhna padega, warna list khaali rahegi.

**3. `key` kya hai?** Ye har line ko uska apna naam deta hai, taaki React use baad me pehchaan sake. Entries me iske liye `id` hai. Ye kis kaam aata hai, agla problem dikhata hai.

**4. Ginti** `cast.length` hai. Wo usi array se aati hai, isliye hamesha list se milti hai.

## Aam galtiyan

- **Jagah dekh kar likhi lines**, `cast[0]` se `cast[3]` tak. Chaar parts ke liye theek dikhta hai, aur Bijli Gul me chhe hain.
- **Khaali case ke liye `cast ? … : …`.** Khaali array bhi true gina jaata hai. Uski `length` poochho.
- **`cast.length && …`.** Length 0 ho to React wahi `0` poster par likh deta hai. Asli haan ya na wala sawaal likho: `cast.length > 0 && …`.

## Poora solution

[[code-tabs]]
