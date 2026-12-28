## Idea

`Router` routes ka ek chhota set hai jise **pata nahi hota ki wo kahan laga hai**. Uske andar `/` ka matlab hai "jahan mujhe lagaya gaya". Wo jagah kaun si hai, ye sirf wahi file tay karti hai jisme `app.use("/books", books)` likha hai. Isliye router doosre address par ja sakta hai, ya do jagah lag sakta hai, aur uski ek line bhi nahi badalti.

## Ek-ek kadam

**1. Routes.** `books.js` me address wo hai jo lagane ki jagah ke baad bachta hai: list aur nayi kitaab ke liye `/`, ek kitaab ke liye `/:id`. Address se aaya id text hota hai aur `find` numbers compare karta hai, isliye `Number` chahiye.

**2. Lagana.** `app.js` router ko `/books` par lagata hai. Ye shabd sirf isi jagah ko pata hai.

**3. Jawab me address.** `Location` me poora path chahiye, aur router ko kisi ne kuch bataya nahi. Par request ko pata hai ki wo kis raaste aayi. `POST /market/books?from=phone` ke liye, router ke andar:

| | |
|---|---|
| `req.originalUrl` | `/market/books?from=phone` |
| `req.baseUrl` | `/market/books` |
| `req.path` | `/` |

`req.baseUrl` wo hissa hai jo saari lagane ki jagahon ne milkar use kar liya. Usme `/` aur naya id jodo, to router kahin bhi laga ho, address sahi hota hai.

## Listen alag file me kyun

Jo file listen karti hai wo import hote hi kuch kar deti hai: ek port le leti hai. `app.js` sirf banata aur export karta hai, isliye koi test, doosra server ya Sunday market use import karke khud tay kar sakta hai. Kaam par lagbhag har Express project aise hi baanta jaata hai, aur test tools isi par chalte hain.

## Aam galtiyan

- **Router me `/books/4` likh dena.** Ye tab tak sahi hai jab tak router kahin aur na lage; phir har link toot jaata hai jabki data sahi dikhta hai.
- **Router ke andar `/books/:id` likhna** aur use root par lagana. Aaj chalta hai, par router ek hi address se bandh gaya.
- **Address `req.originalUrl` se banana.** Request me `?` ho to id uske peeche chala jaata hai.
- **`find` ne jo diya use bina dekhe bhejna.** Anjaan kitaab ke liye ye khaali body ke saath `200` hai.

## Poora solution

[[code-tabs]]
