## Idea

Chaar box wale form ko chaar baatein chahiye: kaunsa box galat hai, aur wahan kya likhna hai. Isliye API jawab me **ek object deti hai jiski keys galat fields hain**. Page har text ko uske apne box ke paas dikha sakta hai, aur school sab kuch ek hi baar me theek kar leta hai.

## Ek-ek kadam

**1. List pehle se maujood hai.** `zod` pehli galat field par nahi rukta. `safeParse` ke baad `sent.error.issues` me har galti hoti hai jo use mili. Sahi values ki jagah `{"school": "GH", "code": "rp"}` ho to usme teen galtiyan hain:

```js
{ path: ["school"], code: "too_small", message: "…" }
{ path: ["code"], code: "too_small", message: "…" }
{ path: ["code"], code: "invalid_format", message: "…" }
```

`path` batata hai ki galti kahan hai. Seedhi (flat) body me `path[0]` hi field ka naam hai. Starter ne `issues[0]` liya aur baaki sab phenk diya.

**2. List se object.** Har naam par ek text rakho:

```js
const fields = {};
for (const issue of sent.error.issues) fields[issue.path[0]] = TEXTS[issue.path[0]];
```

Object me har key ek hi baar hoti hai. `code` ki dono galtiyan ek hi jagah likhti hain, isliye ek hi text bachta hai. Sahi field ka koi issue nahi hota, isliye uski key banti hi nahi.

**3. Text logon ke liye.** Bane-banaye messages, jaise "Too small: expected string to have >=3 characters", programmers ke liye hain. Teacher ke kaam ka text ye hai: "The code is 4 capital letters, as in RAIP". Jo ek text poora niyam bata de, wo us field ki har galti par fit hota hai.

**4. Body nahi hai.** `safeParse(undefined)` ko ek hi galti milti hai: ye object nahi hai. Uska `path` khaali hai, yaani wo kisi field ki nahi. `req.body ?? {}` "kuch nahi" ko "khaali slip" bana deta hai, aur chaaron fields ke naam aa jaate hain.

## Aam galtiyan

- **`if … else if` ki chain, ya jaldi `return`.** Ye hamesha pehli galti par ruk jaata hai. Haath se karo to har field ko alag dekho aur jama karte jao.
- **`z.flattenError(sent.error).fieldErrors` ko waise hi bhej dena.** Ye kaam ka helper hai, par usme har field ke paas texts ki **list** hoti hai. Har ek ka pehla text lo.
- **Jawab me saari fields, sahi wali `null` ke saath.** Jo page poochta hai "kya `school` `fields` me hai?", wo sahi box ko bhi laal kar dega.
- **Sirf `fields`, `error` nahi.** Jo caller fields ke baare me kuch nahi jaanta, use bhi dikhane ke liye ek line chahiye.

## Poora solution

[[code-tabs]]
