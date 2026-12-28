## Idea

Shelf ek kadam andar ho sakti hai ya chaar. Har gehrai ke liye folder nahi bana sakte, isliye `[...path]` baaki saara hissa pakad leta hai aur tumhe list bana kar deta hai. Tumhara page us list me ek ek naam karke neeche jaata hai.

Kuch bhi dikhane se pehle wo teen cases nipta leta hai jinme dikhane ko kuch hai hi nahi: abhi ke liye kahin aur, hamesha ke liye badla, ya hai hi nahi.

## Kadam dar kadam

**1. Abhi ke liye ya hamesha ke liye?** Dono visitor ko aage bhejte hain, par waada alag alag hai.

| Function | Status | Browser kya karta hai |
|---|---|---|
| `redirect()` | 307 | agli baar purana address phir se poochta hai |
| `permanentRedirect()` | 308 | naya yaad rakh sakta hai aur phir kabhi nahi poochta |

Is hafte ki shelf agle Monday koi aur hogi, isliye 308 logon ko purani shelf par hi rok deta.

**2. Purane naam.** Har hisse ko aaj ke naam me badlo, phir poora address milao. Isse baaki hissa bacha rehta hai, aur do purane naamon ke liye bhi ek hi kadam lagta hai.

```tsx
const today = path.map(nameToday).join("/");
if (today !== asked) permanentRedirect(`/craft/${today}`);
```

**3. Neeche jaao.** Pehla naam `firstRow` me dhoondho, agla `shelf.shelves` me, aur aise hi aage. Raaste ki har shelf yaad rakho. Koi na mile to `notFound()` chalao: status 404 hota hai aur `app/not-found.tsx` dikhta hai.

**4. Links usi list se.** Raaste ki shelves hi "You are here" line hain. Doosri shelf ke link me pehle do naam hote hain, aur aise hi aage.

`redirect`, `permanentRedirect` aur `notFound` **throw** karke kaam karte hain, isliye unke baad `return` nahi chahiye. Iska matlab ye bhi hai ki unke aas paas ka `try` unhe pakad leta hai.

## Aam galtiyan

- **Purane naamon ke liye `redirect()`.** Log pahunch jaate hain, par status 307 search engines se kehta hai ki purana address hi rakho.
- **Baaki hissa bhool gaye.** `/craft/floor/carpets/panja` ko `/craft/floor/durries` par khatam nahi hona chahiye. Jisne andar ka link save kiya use wahi shelf chahiye.
- **Aakhri jaane hue naam par ruk jaana.** Tab galat address status 200 ke saath pehle wali shelf dikhata hai, jaise sab theek ho.
- **Shelf ke apne naam se bane links.** `/craft/mats` sirf pehli row me sahi hota. Link me poora raasta chahiye.

[[code-tabs]]
