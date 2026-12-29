**`cast-list.jsx` me component `CastList` likho.** Ye chune hue street play ki cast dikhata hai; abhi do lines haath se likhi hain aur kabhi nahi badalti. Baaki files fixed hain. `CastList` ko prop `cast` milta hai, jo `plays.js` ka ek array hai. Ek entry aisi hoti hai: `{ id: "p2", part: "Dadi", actor: "Meena" }`.

- Ek `ul` dikhao jisme har entry ka ek `li` ho, array ke hi order me. Line aisi ho: `Dadi: Meena`. Part bold ho sakta hai.
- Ek actor ke do parts ho sakte hain. Tab do lines aati hain.
- List ke upar, id `parts` wali line batati hai ki kitne hain: `Parts: 4`.
- `cast` khaali ho to **sirf** ye text dikhao: `Cast not decided yet`. Na list, na number.

Upar ke buttons taiyaar hain. Wo tumhare component ko doosre play ki cast dete hain.

**Example.** Kachra Ghar ke liye poster par `Parts: 2` likha hai, phir `Broom: Anu` aur `Mayor: Harpreet`.
