## Teen tarah ki mushkil

**Post band hai.** Kisi ne galti nahi ki, aur ye har raat hota hai. `askPost` ye baat ek value se kehta hai, aur page use waise hi draw karta hai jaise barf aur hawa ko. Jis cheez ki ummeed hai uske liye throw mat karo.

**Line tooti hai.** Page ke paas dikhane ko kuch nahi. Wo error pakad sakta tha, par use udne dena aasaan hai: jis page ke paas `error.tsx` ho, Next.js uske chaaron taraf ek boundary laga deta hai.

**Layout fail hota hai.** Tab khade hone ki jagah hi nahi bachi. Iske liye `global-error.tsx` hai.

## error.tsx

Ye hamesha ek client component hai. Boundary ko browser me bhi kaam karna hota hai, kisi link par click ke baad, aur uske button ko click handler chahiye. Upar ka layout chhua nahi jaata, isliye hari patti rehti hai aur visitor kahin aur ja sakta hai.

```tsx
export default function WeatherError({ retry }: { error: unknown; retry: () => void }) {
```

Props me do functions hain, aur asli baat unke farak me hai:

- `reset` error saaf karta hai aur wahi cheez phir draw karta hai. Fail hua jawab server se aaya tha aur ab bhi wahi hai, isliye error turant laut aata hai.
- `retry` is hisse ke liye server se phir poochta hai, aur tab draw karta hai. "Try again" se insaan ka yahi matlab hota hai. Ye version 16.3 se stable hai; purane lekh sirf `reset` jaante hain, `router.refresh()` ke saath.

Production me server ke errors ke liye `error.message` me sirf ek aam vaakya hota hai, taaki kuch private bahar na jaaye. Logon ke liye apne shabd likho. Asli error, us insaan ke naam ke saath jise phone karna hai, server ke log me hai.

## Layout me error

`error.tsx` apne folder ke layout ke **andar** hoti hai. Isliye page jo throw kare wo use pakadti hai, par wo nahi jo wahi layout throw kare; wo upar wale folder ki error file tak jaata hai. Root layout ke upar koi folder nahi, sirf `global-error.tsx` hai. Wo root layout ki jagah leti hai, isliye use `<html>`, `<body>` aur apne styles khud laane hote hain.

Ise seedha-saada rakho. Jitni kam cheezein ise chahiye, utni kam cheezein iske saath fail ho sakti hain. Aur poochho ki kya layout ko aisi cheez ka wait karna chahiye jo bas achhi lagti hai: yahan din ki line ke aas-paas ek `try` zyada meherbaan jawab hota.

[[code-tabs]]
