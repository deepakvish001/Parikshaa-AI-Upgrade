## Idea

Jab kuch hota hai, React tumhare handler ko call karta hai aur use ek cheez deta hai: event object. Wo batata hai ki kya hua aur kahan. `event.target` field khud hai, aur `event.target.value` usme abhi ka text hai. React me text field ka `onChange` har key ke baad chalta hai, sirf field chhodne par nahi.

## Kadam dar kadam

**1. Page ke paas jo hai wo dikhao.** Message page me rehta hai aur `text` bankar neeche aata hai:

```jsx
<textarea id="message" rows="3" value={text} />
```

Ab field aur slip ek hi text dikhate hain. Par abhi koi type nahi kar sakta, kyunki page ko kisi key ka pata nahi chalta.

**2. Har badlav page ko batao.**

```jsx
onChange={(event) => onText(event.target.value)}
```

Raasta ek gol chakkar hai. Key aati hai, `onText` naya text upar le jaata hai, page use rakhta hai, aur wo `text` bankar wapas neeche aata hai.

**3. List ke liye bhi yahi.** `select` waise hi chalta hai:

```jsx
<select id="place" value={place} onChange={(event) => onPlace(event.target.value)}>
```

`Lost child` ke liye alag line nahi chahiye. Wo page ke paas jo hai use badalta hai, aur dono fields peeche aate hain.

## Aam galtiyan

- **`onChange={onText}`.** Page ko text ki jagah poora event object milta hai, aur slip par `[object Object]` aata hai.
- **`onChange` ki jagah `onKeyDown`.** Ye letter ke field me aane se pehle chalta hai, isliye slip ek key peeche rehti hai.
- **`value` nahi.** Type karna chalta hai, par `Lost child` ke baad slip bhari hai aur field ab bhi khaali.
- **Har key par `trim()`.** Agla shabd aane se pehle hi aakhri space kat jaata hai, aur `Red bag` ban jaata hai `Redbag`.

## Poora solution

[[code-tabs]]
