**`slip-test.js` poora karo: `slip.js` ka poora object aur poori list test karo.** Booking text ki ek line hai:

```text
BK204 | Asha Nair | 560001 | 1250
```

`slip.js` diya hua hai aur sahi hai. Usme do functions hain:

- `readSlip(line)` ek object deta hai jisme bilkul yahi chaar fields hain: `{ id: "BK204", to: "Asha Nair", pin: "560001", grams: 1250 }`.
- `pinsOf(lines)` aisi lines ki list leta hai aur unke pin codes ki list deta hai, jaise `["560001", "682001"]`.

**Iske rules**

- `id`, `to` aur `pin` text hain, aas-paas ke spaces ke bina. Pin code kabhi number nahi hota.
- `grams` number hai.
- Pins usi order me hote hain jisme lines hain.
- Object ke andar fields ka order **pakka nahi** hai.

**`slip-test.js` poora karo.** Usme jo test hai wo ek hi field dekhta hai. Aise tests likho jo `readSlip` ka **poora object** aur `pinsOf` ki **poori list** jaanchein. `assert` `node:assert/strict` se aata hai, jisme `equal` ke alawa aur functions bhi hain.

**Tumhare tests kaise jaanche jaate hain.** Sahi `slip.js` ke saath wo green hone chahiye, aur aise `slip.js` ke saath bhi jo yahi rules maanta hai par doosre tareeke se likha hai. Rule todne wali har copy ke saath, jaise jo pin ko number `560001` bana de, kam se kam ek test red hona chahiye.
