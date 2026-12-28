## Idea

State batati hai ki field me kya dikhe. Cursor kahan hai, ye wo nahi bata sakti. Focus browser ka hai, aur use element par `focus()` bula kar le jaate hain. Isliye component ko apne do fields tak pahunchne ka raasta chahiye. Wahi ref hai.

## Kadam dar kadam

**1. Har field ka ek ref.** `useRef(null)` ek chhota dabba banata hai jisme ek hi jagah hai, `current`. Page draw hota hai to React usme field rakh deta hai:

```jsx
const nameField = useRef(null);
// …
<input ref={nameField} value={name} … />
```

**2. Sahi entry ke baad naam par jao.** Ye kab hua, handler sabse achha jaanta hai, isliye line wahin hai, effect me nahi:

```jsx
setName("");
setAmount("");
nameField.current.focus();
```

Add par click aur field me Enter, dono form bhejte hain, isliye ek line dono ke liye kaafi hai.

**3. Galat amount ke baad wahan jao aur select karo.** `focus()` cursor ko field me rakhta hai, `select()` text ko mark karta hai. Pehla digit phir `25o` ki jagah le leta hai, kisi ko mitana nahi padta.

**4. Correct the last entry** dono fields bharta hai aur isi tarah amount par jaata hai.

## Aam galtiyan

- **Naam par `autoFocus`.** Ye ek baar chalta hai, jab field aata hai. Uske baad field page me hi rehta hai, isliye doosre gift ke baad kuch nahi hota.
- **`document.querySelector("input")`.** Ye poore page ka pehla field dhoondhta hai. Yahan wo search hai, aur agla naam book ko filter kar deta hai.
- **Message ko dekhne wala effect.** Do galat koshishon ka message ek hi hai. Kuch badla nahi, isliye effect nahi chalta, aur focus Add par rehta hai.
- **Draw karte waqt `nameField.current` padhna.** Pehle draw par field abhi hai hi nahi, wo `null` hai. Use handlers aur effects me istemal karo.

## Poora solution

[[code-tabs]]
