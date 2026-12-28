## Idea

Jab aapka function call hota hai, tab request ka sirf head aaya hota hai: method, address, headers. Body abhi raaste me hai, tukdon me, aur koi vaada nahi karta ki wo kahan kate honge. Isliye use aap khud jama karte ho, aur teen cheezein galat ho sakti hain: wo **bahut lamba** hai, wo **JSON nahi** hai, ya JSON hai par **wo nahi jo aapne maanga tha**.

## Ek-ek kadam

**1. Pehle bytes, text sabse end me.** Hindi ka letter teen bytes ka hota hai. Tukda letter ke andar khatam ho to `text += piece` dono aadhe hisson ko � nishaan bana deta hai, aur letter phir kabhi wapas nahi aata. Isliye aakhri tukde tak sab bytes hi rehte hain:

```js
return Buffer.concat(pieces).toString("utf8");
```

Tez line par chhota body aksar ek hi tukde me aata hai. Tab ye galti pehle lambe Hindi text ka intezaar karti hai.

**2. Aate-aate gino.** Limit na ho to ek hi bhejne wala aapki memory bhar sakta hai. Header `content-length` gayab ho sakta hai, isliye faisla un bytes ki ginti karti hai jo sach me aaye:

```js
size += piece.length;
if (size > LIMIT) return null;
```

**3. Jawab do, line mat kaato.** Lambe body ko rokne ke liye `req.destroy()` achha lagta hai. Par request aur jawab ek hi connection par chalte hain, aur wo `413` ko bhi saath le jaata hai. `return` se loop chhodne par connection khula rehta hai, isliye jawab pahunch jaata hai. (Agar kai megabytes abhi raste me hon, to tab bhi jawab shayad na pahunche. Isliye bade servers thodi der aur padhte hain aur tukde phenk dete hain.)

**4. Text se do sawaal.** Toote JSON par `JSON.parse` throw karta hai, isliye wo `try` me hai. Phir shape ki baari hai. `null` sahi JSON hai, aur `null.title` throw karta hai; `sent?.title` nahi karta.

**5. Wish khud banao.** Sirf `title` aur `author` liye jaate hain. Koi saath me `id` bhi bheje to usse kuch nahi badalta.

## Aam galtiyan

- **Bina `try` ke `JSON.parse`.** `handle` async hai, isliye uska promise reject hota hai, use koi nahi sunta, aur server khatam ho jaata hai.
- **`text.length > 500`.** Ye letters ginta hai, aur Hindi me 500 bytes me letters kaafi kam hote hain.
- **`>` ki jagah `>=`.** Poore 500 bytes wala body mana ho jaata hai.

Kaam par `express.json({ limit: 500 })` kadam 1 aur 2 kar deta hai, aur 400 aur 413 ka jawab bhi khud deta hai.

## Poora solution

[[code-tabs]]
