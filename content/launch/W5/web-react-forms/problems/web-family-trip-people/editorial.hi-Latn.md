## Idea

Row ko do tarah ki pehchaan chahiye. Ek React ke liye: `key`, jo batati hai ki ye kaunsa insaan hai, chahe upar ki rows hat jaayein. Doosri browser ke liye: `id`, jo label ko uske field se jodti hai, aur page par kisi aur field ki wahi id nahi ho sakti. Jo number insaan padhta hai, `Person 2`, wo in dono me se kuch nahi. Wo sirf jagah hai, aur jagah badalti hai.

## Kadam dar kadam

**1. State me logon ki list.** Har ek ki key aisi hai jo dobara kabhi nahi aati.

```jsx
const [people, setPeople] = useState([{ key: 1, name: "", age: "", added: false }]);
const nextKey = useRef(2);
```

**2. `useId` se ids.** Page par har `Person` ko apni alag id milti hai, dono groups me. Har field ke liye peeche ek ending jodo.

```jsx
const id = useId();
```

```jsx
<label htmlFor={`${id}-name`}>Name</label>
```

`useId` page ki ids ke liye hai. Keys ke liye nahi.

**3. Key se jodo aur hatao.**

```jsx
setPeople([...people, { key: nextKey.current++, name: "", age: "", added: true }]);
```

```jsx
setPeople(people.filter((person) => person.key !== key));
```

Number jagah se aata hai, `number={i + 1}`, isliye wo khud khisak jaata hai.

**4. Nayi row par focus.** `autoFocus` ek hi baar chalta hai, jab field page par aata hai. Use `person.added` diya hai, isliye page khulne par pehli rows focus nahi leti. Remove ke baad wo button hi nahi rehta, isliye `addButton.current.focus()` focus ko aise button par rakhta hai jo rehta hai.

## Aam galtiyan

- **Number se ids.** `person-1-name` akela lagta hai, par component page par do baar hai. Tab bus group ka label train group ka field kholta hai.
- **Jagah ko key banana.** Fields apna text khud rakhte hon to Remove aakhri field ko hatata hai. Chitra gayab aur Bittu wahin.
- **Length se key.** Teen me se ek hatao aur ek jodo: ab do rows ki key 3 hai, aur ek me likho to dono me likha jaata hai.
- **Har row par `autoFocus`.** Page khulte hi aakhri group me kood jaata hai.

## Poora solution

[[code-tabs]]
