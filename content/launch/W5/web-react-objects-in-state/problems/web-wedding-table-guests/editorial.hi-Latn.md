## Idea

`plan.js` me mehmaan tables ke andar hain. Padhne me ye aasaan hai, badalne me mushkil: har baar mehmaan ko ek list se nikaalkar doosri me daalna padta hai. Isliye mehmaan ek seedhi list me rakho, aur har mehmaan batata hai ki wo kis table par hai. Jiske paas ek hi `table` hai wo do jagah ho hi nahi sakta.

## Kadam dar kadam

**1. Plan ko ek baar seedha karo, component ke bahar.**

```jsx
const firstGuests = [...firstTables, { ...noTable, guests: waiting }].flatMap((place) =>
  place.guests.map((guest) => ({ ...guest, table: place.id })),
);
```

No table yet bhi baaki jagahon jaisi ek jagah hai. Bas uski seats ginni nahi hain.

**2. Teen state:** tables, mehmaan, aur chune hue mehmaan ki id. Kaun kahan baitha hai, ye nikaala jaata hai:

```jsx
const at = (placeId) => guests.filter((guest) => guest.table === placeId);
```

**3. Ek move matlab ek nayi list.** Mehmaan usme apni purani jagah chhodta hai aur aakhir me doosri `table` ke saath aata hai:

```jsx
const others = guests.filter((guest) => guest.id !== chosenId);
setGuests([...others, { ...chosen, table: placeId }]);
```

`at` list ka order rakhta hai, isliye mehmaan baaki logon ke peeche baithta hai.

**4. Table band karna** wahi kaam hai, kai mehmaanon ke liye. Jo wahan baithe the wo `table: noTable.id` ke saath aakhir me jaate hain, aur table filter se nikal jaati hai.

**5. First plan** pehli values phir se set karta hai. Unhe kabhi badla nahi gaya, isliye wo ab bhi sahi hain.

## Aam galtiyan

- **Nested tables par do kadam.** Ek `setTables` mehmaan ko nikaalta hai, agla use daalta hai. Dono usi purani tables se shuru hote hain, isliye doosra jeet jaata hai, aur mehmaan dono jagah baitha hai.
- **`splice` aur `push`.** Ye `plan.js` ki lists ke andar likhte hain. Phir First plan badla hua plan wapas laata hai.
- **Sirf `map` se `table` badalna.** Mehmaan list me purani jagah par rehta hai aur baaki logon se aage baith sakta hai.
- **Sirf table hatana.** Uske mehmaan ab bhi us table ka naam lete hain jo hai hi nahi, isliye koi list unhe nahi dikhati.

## Poora solution

[[code-tabs]]
