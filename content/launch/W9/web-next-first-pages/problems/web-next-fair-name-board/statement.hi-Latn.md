Nagpur Handloom Fair ki site me teen pages hain: `/`, `/timings` aur `/reach-us`. Teeno khaali-khaali lagte hain: na fair ka naam, na menu, na rang.

Next.js me `app/layout.tsx` **root layout** hai. Wo site ke har page ke chaaron taraf rehta hai. `<html>` aur `<body>` wahi deta hai, aur jahan usme `{children}` likha hai, wahan Next.js us waqt ka page rakhta hai. Poori site ki CSS bhi yahin aati hai: file ke upar `import "./globals.css"` likhna kaafi hai.

**`app/layout.tsx` poora karo.** Pages taiyaar hain, unhe mat badlo. Har page par ye hona chahiye:

- `<html>` par `lang="en"`, kyunki site English me hai
- `app/globals.css` ki styles, jisse background cream ho jaaye
- sabse upar ek `<header>`, jisme `Nagpur Handloom Fair` likha ho aur ek `<nav>` me teen links hon: `Home` ka `/`, `Timings` ka `/timings`, `Reach us` ka `/reach-us`. Seedha `<a>` chalega.
- phir khud page. Har page apna `<main>` pehle se laata hai, isliye screen par ek hi hona chahiye.
- sabse neeche ek `<footer>`, jisme `Reshimbagh Ground, Nagpur 440009` ho

**Example.** Jo `/timings` kholta hai use naam aur menu dikhta hai, phir heading `Timings` aur teen din, phir ground ka address.

CSS me in hisson ke liye classes hain: `site-header`, `site-name`, `site-nav`, `site-footer`. Chaho to use karo.
