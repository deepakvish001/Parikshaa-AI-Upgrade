## Idea

Headings aapke page ki vishay-suchi hain. Jo page dekh sakta hai wo aankhon se ek title se doosre par jaata hai. Jo dekh nahi sakta wo yahi kaam **screen reader** se karta hai, yaani wo program jo page ko bol kar padhta hai: ek key dabao aur agli heading aa jaati hai, level ke saath. "Mess, level 2. Meal times, level 3." Isliye level ko sach batana chahiye ki kaun kiske andar hai.

## Kadam-kadam

**1. Parts dhoondho.** Rooms, Mess, Visitors aur Going home barabar me khade hain. Chaaron `<h2>` hain.

**2. Dekho andar kaun rehta hai.** Meal times, Guest plates aur Sick meals teenon Mess ke andar hain, isliye teenon `<h3>` hain:

```html
<h2>Mess</h2>
<h3>Meal times</h3>
<p>Breakfast 7:30 to 9, lunch 12:30 to 2, dinner 7:30 to 9.</p>
<h3>Guest plates</h3>
```

**3. Wapas upar aao.** Visitors naya part hai, isliye wo phir se `<h2>` hai. Neeche jaate waqt ek-ek kadam lo, 2 se 3. Upar aate waqt jitna chaaho utna kood sakte ho.

Numbers iska saboot hain. Hamari style sheet levels ginti hai, isliye galat level par number bhi galat aata hai.

## Aam galtiyan

- **`<h4>`, kyunki wo chhota dikhta hai.** Ab level 3 gaayab hai, aur sunne wale ko lagta hai ki koi title chhoot gaya. Size style sheet ka kaam hai, aur wo kabhi bhi badal sakta hai.
- **Har part ke liye `<h1>`, kyunki wo bada hai.** Phir kitaab ke paanch naam ho jaate hain.
- **Har naye title par ek level neeche.** `<h3>`, `<h4>`, `<h5>` ginti nahi hai. Padosiyon ka level same hota hai.
- **Wapas upar aana bhoolna.** Visitors par `<h3>` lagaya to milne ka time mess ka rule ban jaata hai.

HTML me `<h6>` tak levels hain. Zyadatar pages ko teen se zyada kabhi nahi chahiye.

## Poora solution

[[code-tabs]]
