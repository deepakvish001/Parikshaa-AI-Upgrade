## Idea

Page ko kya yaad rakhna hai? Envelopes apne ticks ke saath, aur teen filters. Bas. Screen ki list, uski ginti aur total inhi se nikalte hain, isliye har draw par nikaale jaate hain, rakhe nahi jaate.

## Kadam dar kadam

**1. Do states, register me.** Pehli me aathon envelopes rehte hain, screen par chahe jo dikhe:

```jsx
const [all, setAll] = useState(envelopes);
const [filters, setFilters] = useState({ search: "", side: "All", onlyOpen: false });
```

**2. Dono se ek list.** `all.filter(…)` har envelope se teeno sawaal poochta hai. Wo nayi list banata hai aur `all` ko waisa hi chhodta hai. Isliye filter hatao to rows wapas aati hain, apne purane order me.

**3. Usi list ko gino aur jodo.** `shown.length` aur `shown.reduce(…)` rows se alag baat nahi keh sakte, kyunki dono wahi `shown` padhte hain.

**4. Tick `all` ka ek envelope badalta hai.** Wo apni `id` se milta hai:

```jsx
setAll(all.map((envelope) => (envelope.id === id ? { ...envelope, thanked: !envelope.thanked } : envelope)));
```

Aakhri filter on ho to agle draw par wo envelope fit nahi hota. Row khud chali jaati hai, use nikaalne ka koi code nahi.

## Aam galtiyan

- **Filter ki hui list ko state banana.** Wo sirf chhoti ho sakti hai. Jo nikaal diya wo gaya.
- **List me jagah se row ko pehchanna.** Filter lagte hi screen ki doosri row doosra envelope nahi rehti.
- **Total ko state banana.** Filters me use set karte ho aur tick par bhool jaate ho.
- **Sirf `name.includes(search)`.** Pehle dono taraf ko chhote letters me badlo.

## Poora solution

[[code-tabs]]
