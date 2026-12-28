Gyan Jyoti Village Library ka page theek dikhta hai, par uska har hissa ek `<div>` hai. Meena screen reader chalati hai. Wo seedhe nayi books par jana chahti hai, aur uske reader ko is page par koi hissa nahi milta. **`index.html` me tags badlo** taaki har hissa bataye ki wo kya hai.

Paanch box paanch elements bante hain, har ek **ek hi baar**:

- `<header>`: box `band`, jisme library ka naam aur jagah hai
- `<nav>`: box `links`, jisme chaar links hain
- `<main>`: box `desk`, jisme wo hai jo sirf is page ki baat hai, yaani nayi books aur unhe ghar le jaane ka tareeka
- `<aside>`: box `beside`, jisme topic ke saath ki baatein hain, yaani opening hours aur story hour
- `<footer>`: box `end`, jisme librarian wali line hai

"New books this week" wali line page ka akela `<h1>` banti hai. Wo `<main>` ke andar hi rehti hai.

**Kya nahi badalta:**

- Saare texts, unka order aur saari classes. Page laptop aur phone dono par waisa hi dikhna chahiye jaisa abhi dikhta hai.
- Box `wrap` sirf do hisson ko saath-saath rakhta hai. Uska apna koi matlab nahi hai, isliye wo `<div>` hi rehta hai.
- Paanchon me se koi bhi doosre ke andar nahi hota.

**Example.** `<div class="band">…</div>` ban jaata hai `<header class="band">…</header>`: shuru aur ant me naya naam, class wahi.
