Bhola Sarayu hostel ke chaaron blocks me paani ke cans pahunchate hain. Subah orders words ki tarah aate hain: block, colon aur cans ka number:

```
node cans.js A:12 B:0 D:x
```

**`cans.js` poora karo.** Is command ke liye sahi orders **standard output** par jaate hain:

```
Block A: 12
Block B: 0
```

aur har galat order **standard error** par, word waisa hi jaisa type hua tha:

```
Cannot read D:x
```

**Sahi order** me block `A`, `B`, `C` ya `D` hota hai, phir colon, phir 0 ya usse bada poora number, digits me likha hua. Jis block ko kuch nahi chahiye wo `B:0` kehta hai. Baaki har word galat hai: `E:3`, `C:2.5`, `B:-1`, aur `B:` jiske colon ke baad kuch nahi.

**Saare words dekhe jaate hain**, usi order me jisme wo aaye. Ek galat word apne baad walon ko nahi rokta.

**Do raaste kyun?** `console.log` standard output par likhta hai, `console.error` standard error par. `node cans.js A:12 D:x > orders.txt` me sirf pehla file me jaata hai. Message screen par rehta hai, jahan Bhola use dekh lete hain.

**Exit code** chalane wale ko batata hai ki kaam kaisa raha. Har order sahi tha to 0, ek bhi galat tha to 1. `process.exitCode = 1` ise set karta hai, aur program aage chalta rehta hai.

**Ek bhi word na ho** to standard output khaali rehta hai, standard error par ek line aati hai, `No orders`, aur exit code 1 hota hai.
