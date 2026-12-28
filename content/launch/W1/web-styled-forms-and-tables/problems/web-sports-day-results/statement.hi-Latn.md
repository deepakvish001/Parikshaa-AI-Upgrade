Sports teacher is page se certificates baant rahe hain. Dasvi row tak pahunchte hi pata nahi chalta ki kaun sa column kiska hai. **`style.css` me rows ko ek box me scroll hone do, aur headings ruki rahein.** HTML pakka hai: do tables, har ek apne `.box` me. "The table" ke neeche ke diye hue rules bhi badal sakte ho; unme se ek-do raaste me aate hain.

**Box**

- Har `.box` apni table ke saath badhta hai, par `336px` se ooncha kabhi nahi. Jo nahi aata wo box ke andar scroll hota hai.
- Chhoti table ka box chhota hai, rows ke neeche khaali jagah ke bina.

**Heading row**

- Rows neeche chalti hain, par ye box ke upar wale kinare par rehti hai.
- Iske peeche se kuch nahi dikhta. Har heading cell (`thead` ka `th`) ka apna background hai, `#1f1f24`.
- Iske neeche peeli line hai jo iske saath rehti hai. Line har heading cell ka neeche wala border hai: `3px solid #ffd34d`.
- Cells ke beech koi gap nahi.

Page kabhi sideways scroll nahi karta, phone par bhi nahi.

**Example.** Students ka box "4 x 100 m, boys" tak scroll karo. "Event", "Winner", "Result" aur "Certificate" ab bhi upar hain, neeche peeli line ke saath. Staff table me do hi rows hain, isliye uska box chhota hai.
