## Do padhne wale

Page ke do tarah ke padhne wale hote hain. Insaan shabd padhta hai. Program **status** padhta hai: search engine, link checker, club ka app. 200 ke saath "Sorry!" program se kehta hai ki ye achha page hai, ise rakh lo. Isliye asli 404 chahiye.

## Page ko rokna

```tsx
const trek = await trekCalled(slug);
if (trek === null) notFound();
```

`notFound()` kabhi wapas nahi aata. Wo throw karta hai, Next.js use pakadta hai, 404 jawab deta hai, aur page ki jagah sabse paas wali `not-found.tsx` draw karta hai. TypeScript ye jaanta hai: is line ke baad `trek` `null` nahi ho sakta.

File ki khoj page ke folder se upar ki taraf jaati hai. Trek ke liye `[slug]` wali milti hai. Jo address kisi page se match hi nahi karta uska koi folder nahi, isliye use `app` ki jad wali milti hai. Isliye site me aksar do hoti hain, alag shabdon aur alag raaston ke saath.

Dono apne upar ke layouts ke andar draw hoti hain, isliye hari patti bani rehti hai.

## Gayab hona aur cancel hona ek nahi

Barfila Lake wala trek hai. Uska naam hai, aur uske baare me khabar hai. 404 us khabar ko phenk deta. 404 ko "aisi koi cheez hai hi nahi" ke liye rakho, aur baaki sab ko page ki tarah draw karo, khabar buri ho tab bhi.

## loading.tsx wala jaal

Jawab sabse pehle status bhejta hai. Agar page ke paas `loading.tsx` hai aur trek aane me der lagti hai, to grey tasveer pehle nikal jaati hai, 200 ke saath, aur `notFound()` use badalne ke liye bahut der se aata hai. Visitor ko sahi shabd dikhte hain, aur Next.js ek nishaan jodta hai jo search engines se kehta hai ki page mat rakho. Par jo status dekhta hai use 200 dikhta hai. Jahan status zaroori ho, wahan pehle dekho aur usse pehle koi fallback mat dikhao.

## Aam galtiyan

- **Logon ko list par bhej dena.** Achha lagta hai, par tab mara hua address aisa lagta hai jaise zinda ho aur kahin aur chala gaya ho.
- **`notFound()` ko `try` me rakhna.** Wo throw karke hi kaam karta hai, isliye `catch` use nigal jaata.

[[code-tabs]]
