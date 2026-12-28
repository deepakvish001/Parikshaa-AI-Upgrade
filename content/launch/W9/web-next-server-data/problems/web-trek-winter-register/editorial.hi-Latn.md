## Page khud file padh sakta hai

Akele React me component wait nahi kar sakta. Data baad me aata hai, effect aur state ke raaste, aur pehli tasveer khaali hoti hai. App Router ka page ek **server component** hai, aur isse do cheezein badal jaati hain:

- Wo Node me chalta hai, isliye wo file khol sakta hai, database se pooch sakta hai ya secret use kar sakta hai.
- Wo `async` ho sakta hai. Next.js uska wait karta hai, aur HTML tab bhejta hai jab data usme aa chuka ho.

Isliye yahan na effect hai, na state, na "loading". Page text maangta hai, aur agli line ke paas wo hota hai:

```tsx
const text = await readFile(join(process.cwd(), "lib", "register.txt"), "utf8");
```

`process.cwd()` project ka folder hai. `./register.txt` jaisa path bhi wahin se dhoondha jaata hai, page ke folder se nahi, aur ye baat bahut logon ko chaunkati hai.

## Text se rows tak

Ek baar me ek kadam lo, to har kadam padhne me aasaan rehta hai: lines me split karo, trim karo, khaali lines aur notes chhodo, baaki ko `|` par split karo. Hisson ko bhi trim karo, kyunki office apne columns seedhe rakhne ke liye spaces daalta hai.

Seats ek hi baar `Number` se number banti hain. Uske baad `0` ek saaf case hai.

## Visitor ko kya milta hai

Server component ka code browser tak kabhi nahi jaata. Sirf wo jaata hai jo wo return karta hai. Notes server par padhe gaye aur wahin chhod diye gaye, isliye source me koi unhe nahi dhoondh sakta.

Agar kisi client component ko poora text prop me de do, to ye baat khatam ho jaati hai: client components ke props page me likhe jaate hain. Screen waisi hi dikhegi, aur office ki chaabi ka pata sabke saamne hoga.

## Aam galtiyan

- **`await` bhoolna.** `readFile` promise deta hai, aur TypeScript kehta hai ki promise me `split` nahi hota.
- **Khaali lines bhoolna.** Khaali line split hokar ek khaali hissa deti hai, aur page par bina trek wali row aa jaati hai.
- **Page ko client component banana.** Tab `node:fs` import hi nahi ho sakta.

[[code-tabs]]
