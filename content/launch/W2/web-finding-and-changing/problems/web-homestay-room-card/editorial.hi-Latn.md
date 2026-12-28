## Idea

Element ek object bhi hai. Uske kai attributes tum us object ki properties ki tarah padh aur set kar sakte ho: `picture.alt`, `call.href`, `book.disabled`. Card ke apne `data-` attributes ek hi jagah milte hain, `card.dataset` me. Isliye function bas ek object se jaankari doosron tak le jaata hai.

## Kadam-kadam

**1. Card padho.** `dataset` me har `data-` attribute ki ek property hai, `data-` ke bina:

```js
const room = card.dataset;
room.name;     // data-name
room.perNight; // data-per-night
```

Property me dash nahi likh sakte, isliye `per-night` ban jaata hai `perNight`: dash hat jaata hai, agla letter capital hota hai.

**2. Text, `alt` aur link bharo.**

```js
picture.alt = room.view;
price.textContent = `₹${room.perNight} a night`;
call.href = `tel:${room.phone}`;
```

**3. Kya kamra bhara hai?** `dataset` me sab kuch text hai, numbers bhi. Text `"0"` `if` me true maana jaata hai, isliye pehle use number banao:

```js
const isFull = Number(room.beds) === 0;
```

**4. Dono taraf batao.** `disabled` aur `hidden` aisi properties hain jo `true` ya `false` leti hain. Inhe har baar set karo:

```js
book.disabled = isFull;
full.hidden = !isFull;
```

## Aam galtiyan

- **`setAttribute("disabled", false)`.** HTML me ye attribute bas maujood hone se kaam karta hai, uski value se fark nahi padta. `disabled="false"` bhi disabled hai, isliye koi kamra book nahi hota.
- **`!room.beds`.** Ye sirf khaali text par true hai. `"0"` khaali nahi hai, aur bhara hua kamra book ho jaata hai.
- **Sirf bhara hua case.** `if (isFull) { book.disabled = true; }` button ko phir kabhi nahi kholta. Apple loft ke baad har kamra bhara lagta hai.
- **`room["per-night"]`.** Aisi koi property hai hi nahi, aur price me `₹undefined a night` aata hai.

## Poora solution

[[code-tabs]]
