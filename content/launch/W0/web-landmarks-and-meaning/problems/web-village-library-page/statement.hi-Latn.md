**`index.html` me tags badlo** taaki har hissa bataye ki wo kya hai. Abhi har hissa `<div>` hai, isliye screen reader ko koi hissa nahi milta.

Paanch box paanch elements bante hain, har ek **ek hi baar**:

- `<header>`: box `band`, library ka naam aur jagah
- `<nav>`: box `links`, chaar links
- `<main>`: box `desk`, jo sirf is page ki baat hai: nayi books aur unhe ghar le jaane ka tareeka
- `<aside>`: box `beside`, topic ke saath ki baatein: opening hours aur story hour
- `<footer>`: box `end`, librarian wali line

"New books this week" line page ka akela `<h1>` banti hai. Wo `<main>` ke andar hi rehti hai.

**Kya nahi badalta:**

- Saare texts, unka order aur saari classes. Page laptop aur phone par abhi jaisa dikhe.
- Box `wrap` sirf do hisson ko saath rakhta hai, isliye wo `<div>` hi rehta hai.
- Paanchon me koi doosre ke andar nahi.

**Example.** `<div class="band">…</div>` ban jaata hai `<header class="band">…</header>`.
