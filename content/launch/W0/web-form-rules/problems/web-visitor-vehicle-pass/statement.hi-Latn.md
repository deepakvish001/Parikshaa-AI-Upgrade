Banyan Tech Park ke gate par visitors form bharte hain aur guard pass print karta hai. Pass par desk code aur vehicle number har baar alag tarah se likhe aate hain.

**`index.html` me Desk code aur Vehicle number wale fields badlo.** Unke labels, `id` aur `name` waise hi rehte hain.

- **Desk code** bharna zaroori hai: `A` se `F` tak ka ek capital letter, ek hyphen, phir 3 ya 4 digits.
- **Vehicle number** khaali reh sakta hai. Agar bhara hai to: 2 capital letters, 2 digits, 1 se 3 capital letters, 4 digits, aur har hisse ke beech ek space.

Baaki har value ko browser rok leta hai.

**Uska message.** Value galat ho to browser ke apne message me ye bhi likha ho:

- Desk code: `One letter from A to F, a hyphen, 3 or 4 digits`
- Vehicle number: `Like KA 05 MN 1234, in capital letters with spaces`

**Hint jo tika rahe.** Dono fields ke neeche ek line likho jo hamesha dikhti rahe. Screen reader use apne field ke saath hi padhe, aur label me sirf uske apne shabd rahen.

- `id="desk-hint"`: `Example: C-1204`
- `id="vehicle-hint"`: `Example: KA 05 MN 1234. Leave it empty if you come on foot.`

**Example.** `C-1204` ke saath `KA 05 MN 1234` print hota hai. `C1204` aur `KA05MN1234` ruk jaate hain.
