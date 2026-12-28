## Idea

Class batati hai ki element **kya** hai. Yahan look is par tika hai ki wo apni behnon ke beech **kahan** khada hai, aur ye roz badalta hai. Isliye ginti browser ko karne do. Jab bhi row judti hai, wo phir se ginta hai.

## Kadam-kadam

**1. Har teesri row.** `3n` me browser `n` ki jagah 0, 1, 2, 3 aur aage ke number rakhta hai. Isse 3, 6, 9 aur aage milta hai (row 0 hoti hi nahi):

```css
.ledger tbody tr:nth-child(3n) {
  background-color: rgb(207, 230, 243);
}
```

Ginti har parent me nayi shuru hoti hai, isliye dono sheets ki apni row 3 hai.

**2. Sabse nayi row.** `tr:last-child` apne aap nayi row par chala jaata hai. Purani row usi pal match karna band kar deti hai.

**3. Din.** `td:first-child` ko dheere padho: "wo `td` jo apne parent ka pehla child hai". Parent row hai, isliye har row me ek milta hai. Head ke cells `th` hain, isliye wo match nahi karte.

**4. Baaki paisa.** Saade card me children hain `h3`, `p`, `p`, `p`. Tag wale card me hain `h3`, `span`, `p`, `p`, `p`. Doosra `p` ek card me child 3 hai aur doosre me child 4. Sirf tag se ginne par dono me ek hi jawab aata hai:

```css
.member p:nth-of-type(2) {
  color: rgb(168, 50, 30);
  font-weight: 700;
}
```

## Aam galtiyan

- **"Doosra `p`" ke liye `p:nth-child(2)`.** Iska matlab hai "child number 2, agar wo `p` ho". Saade card me ye pehle `p` par lagta hai; tag wale card me kisi par nahi.
- **Aakhri row ke liye `tr:nth-child(8)`.** Aaj sahi, kal galat.
- **Din ke liye `tr:first-child td`.** Ye pehli row ke saare cells hain. Colon se pehle jo likhte ho, wahi chuna jaata hai.
- **Bina tag ke `tr > :first-child`.** Ye head ka pehla `th` bhi le leta hai, aur gehre neele par gehra text de deta hai.

## Poora solution

[[code-tabs]]
