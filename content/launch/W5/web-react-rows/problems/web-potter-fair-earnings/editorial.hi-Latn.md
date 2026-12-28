## Idea

Table ke teen hisse hain, aur har hissa list se apne tareeke se banta hai. Head hamesha same hai. Body me har sale ki ek row hai. Foot poori list se nikla ek jawab hai. Kuch sambhaal kar nahi rakhna: component ko jab bhi list milti hai, wo sab nikaal leta hai.

## Ek ek kadam

**1. Pehle khaali din.** Jaldi laut jao, phir baaki code maan sakta hai ki rows hain:

```jsx
if (sales.length === 0) return <p className="empty">Nothing sold on {day}</p>;
```

**2. Har sale ki ek row.** Key sale ki apni `id` hai, us bahar wale element par jo `map` lautata hai:

```jsx
{sales.map((sale) => (
  <tr key={sale.id}>
    <th scope="row">{sale.item}</th>
    <td>₹{sale.price * sale.sold}</td>
  </tr>
))}
```

`scope="row"` ho to screen reader `₹600` padhne se pehle "Water pot" bolta hai.

**3. Totals.** 0 se shuru karo aur sale by sale jodo:

```jsx
const earned = sales.reduce((sum, sale) => sum + sale.price * sale.sold, 0);
```

Component ke andar `for` loop bhi utna hi achha hai. Result ko body ke baad `tfoot` me rakho.

## Aam galtiyan

- **`th` bina `scope` ke.** Dikhta same hai, par ye kahin nahi likha ki wo row ki heading hai ya column ki.
- **Saare prices aur saare pieces jodkar guna karna.** Har price apne hi pieces ka hai. Row me guna karo, phir jodo.
- **Total component ke bahar rakhna.** Wo phir kabhi 0 nahi hota, isliye Sunday me Saturday ka paisa bhi jud jaata hai.
- **`reduce` bina pehli value ke.** Khaali list par wo error deta hai, aur Monday ko poora page khaali ho jaata hai.

## Poora solution

[[code-tabs]]
