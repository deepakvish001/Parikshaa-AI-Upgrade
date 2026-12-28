## Idea

`sort` aur `reverse` nayi list nahi banate. Wo usi list ko badalte hain jis par bulaye gaye, aur wahi list wapas dete hain. Toote hue page ki do galtiyan isi ek wajah se hain. React ko phir wahi list milti hai, isliye wo kuch nahi banata. Aur `carts` khud ab doosre order me hai, isliye kisi ko nahi pata ki pehle kaun aaya tha.

## Kadam dar kadam

**1. Dekho ki state asal me kya hai.** Khareedar ek hi cheez chunta hai: order. Isliye sirf uska naam rakho.

```jsx
const [order, setOrder] = useState("As they came");
```

**2. Har order ke liye batao ki wo `carts` se kaise nikalta hai.**

```jsx
"Last cart first": () => [...carts].reverse(),
"Cheapest first": () => [...carts].sort((a, b) => a.price - b.price),
```

`[...carts]` ek nayi list hai jisme wahi chhah thele hain. Sirf ye copy ulti ya sort hoti hai.

**3. List ko component chalte waqt nikaalo.**

```jsx
const list = orders[order]();
```

Ye har baar `carts` se shuru hoti hai. Isliye pehle kaunsa button daba tha usse fark nahi padta, aur doosra click wahi list deta hai.

**4. Barabar daam.** `sort` barabar daam wale thelon ko usi order me rakhta hai jisme wo mile. Ramesh aur Iqbal dono ₹24 maangte hain, aur Ramesh pehle aaya. Dearest first ke liye `b.price - a.price` compare karo, wo tab bhi aise hi khade rehte hain.

**5. Daba hua button** wo hai jiska naam order hai: `aria-pressed={name === order}`.

## Aam galtiyan

- **Der se copy karna.** `[...carts.sort(…)]` badlav dikhata to hai. Par copy banne se pehle `carts` sort ho chuka tha, aur As they came sort ki hui list dikhata hai.
- **Page par jo hai use ulta karna.** Cheapest first ke baad isse daam wali list milti hai, aur har agla click use phir palat deta hai.
- **Dearest first ko cheapest first ulta karke banana.** Barabar daam bhi ulte ho jaate hain, isliye Iqbal Ramesh se pehle aa jaata hai.
- **Compare function me `a.price > b.price`.** Ye true ya false deta hai. `sort` ko number chahiye: 0 se kam, 0, ya 0 se zyada.

## Poora solution

[[code-tabs]]
