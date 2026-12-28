Pichhle saal ki diary me aaj bhi `/treks/neel-valley` ka link hai, ek trek jo ab club ke paas nahi hai. Page jawab deta hai `Sorry!`, aur status 200 ke saath, jaise sab theek ho. Isliye search engines us mare hue page ko apni list me rakhe hue hain.

**Teen files poori karo:** `app/treks/[slug]/page.tsx`, `app/treks/[slug]/not-found.tsx` aur `app/not-found.tsx`. Treks `lib/treks.ts` se aate hain, jo taiyaar hai.

| Address | Status | Page kya dikhata hai |
|---|---|---|
| Ek trek, `/treks/chandni-pass` | 200 | Heading `Chandni Pass` aur text `3 days` |
| Cancel hua trek, `/treks/barfila-lake` | 200 | Heading `Barfila Lake` aur text `Called off: snow on the road` |
| Koi trek nahi, `/treks/neel-valley` | 404 | Heading `No such trek`, aur `/treks` ka link `See all treks` |
| Koi aur anjaan address, `/shop/boots` | 404 | Heading `Nothing at this address`, aur `/` ka link `Go to the first page` |

- Cancel hua trek abhi bhi hai: `calledOff` me wajah hai, aur log use padhna chahte hain.
- Address bar me wahi address rehta hai jo maanga gaya tha.
- Club ki hari patti upar bani rehti hai, anjaan trek ke liye bhi.
