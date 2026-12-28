## Idea

Ek number yaad rakho: kitni lines dikh sakti hain, `limit` me. Button use badhata hai, filter use wapas laata hai, aur `render` usi se lines, button aur khaali wali line nikaalta hai. Sirf focus ka `render` ko pata nahi ho sakta, isliye uska khayal click rakhta hai.

## Kadam-kadam

**1. Pehle filter, phir kaato.** `chosen.slice(0, limit)` hamesha 0 se shuru hota hai, isliye purani lines apni jagah par rehti hain. `limit` end se aage nikal jaye to bhi koi nuksaan nahi.

**2. Gino kitna bacha hai.**

```js
const left = chosen.length - limit;
more.textContent = `Show ${Math.min(left, STEP)} more`;
more.hidden = left <= 0;
```

23 balls aur 20 lines par `left` 3 hai. Agle click ke baad wo -2 hai, isliye button chhup jaata hai.

**3. Focus le jao.** `limit` badalne se pehle purana wala rakh lo. Wahi pehli nayi line ki jagah bhi hai, kyunki jagah 0 se gini jaati hai:

```js
const firstNew = limit;
limit += STEP;
render();
balls.children[firstNew].focus();
```

`<li>` sirf `tabindex` ke saath focus leta hai. Value `-1` se `focus()` chalta hai, par Tab key wahan nahi rukti.

## Aam galtiyan

- **Filter count ko nahi badalta.** Do clicks ke baad `limit` 15 hai, isliye saari 8 boundaries ek saath aa jaati hain.
- **Pakka `Show 5 more`.** End me wo paanch lines ka vaada karta hai aur teen laata hai.
- **Focus ko waise hi chhod dena.** Aakhri click usi button ko chhupa deta hai jis par focus hai. Browser focus gira deta hai, aur insaan ko apni jagah phir se dhoondhni padti hai.
- **`left < 0`.** Wickets theek 5 hain, isliye `left` 0 hai aur page `Show 0 more` dikhata hai.

## Poora solution

[[code-tabs]]
