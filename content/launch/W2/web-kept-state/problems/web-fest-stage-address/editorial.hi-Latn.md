## Idea

Mann karta hai ki day aur stage ko do variables me **aur** address me, dono jagah rakhein. Tab do jagah ko sehmat rehna padta hai, aur Back sirf ek ko badalta hai. Choice **ek hi jagah rakho: address me**. Buttons sirf use likhte hain. Ek function use padhkar programme dikhata hai. Phir links, Back aur Forward apne alag code ke bina chalte hain.

## Kadam-kadam

**1. Hash padho, aur uspar shak karo.** Address koi bhi type kar sakta hai. `URLSearchParams` text ko kisi bhi kram me alag-alag kar deta hai:

```js
const parts = new URLSearchParams(location.hash.slice(1));
const day = parts.get("day");
const stage = parts.get("stage");
return {
  day: DAYS.includes(day) ? day : "1",
  stage: STAGES.includes(stage) ? stage : "lawn",
};
```

Har hisse ka apna default hai, isliye `#day=7&stage=hall` phir bhi hall kholta hai. Hash ho hi nahi to dono hisse `null` hain aur dono defaults aate hain.

**2. Do pal par dikhao.** `hashchange` har badlaav ke baad aata hai, par page khulne par nahi:

```js
window.addEventListener("hashchange", show);
show();
```

**3. Buttons sirf likhte hain.** `location.hash` set karne se history me step judta hai aur `hashchange` aata hai, aur dikhana wahi karta hai:

```js
function choose(change) {
  const now = readHash();
  const next = { ...now, ...change };
  if (next.day === now.day && next.stage === now.stage) return;
  location.hash = `day=${next.day}&stage=${next.stage}`;
}
```

Ye milaan pehli visit par kaam aata hai. Abhi hash nahi hai, par day 1 lawn par dikh raha hai. Iske bina Day 1 dabane par `#day=1&stage=lawn` likha jaata, ek naya step jo bilkul waisa hi dikhta hai.

## Aam galtiyan

- **`history.replaceState`.** Address sahi hai, par purana mit gaya, isliye Back ke paas jaane ko kuch nahi.
- **Sirf `hashchange` sunna.** Haath se sab chalta hai, aur dost ko bheja link day 1 kholta hai.
- **Ek galti par dono hisse reset karna.** Galat day hall ko bhoolne ki wajah nahi hai.
- **Bina soche `history.pushState`.** Wo chal sakta hai, par `hashchange` nahi bhejta: programme khud dikhana padta hai, aur wo same address par bhi step jodta hai.

## Poora solution

[[code-tabs]]
