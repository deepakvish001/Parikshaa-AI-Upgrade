**Anjaan addresses par status 404 aur madad wala page dikhao.** Teen files poori karo: `app/treks/[slug]/page.tsx`, `app/treks/[slug]/not-found.tsx` aur `app/not-found.tsx`. Treks `lib/treks.ts` se aate hain, jo taiyaar hai. Abhi `/treks/neel-valley`, jo trek club ke paas ab nahi, `Sorry!` deta hai, aur status 200, jaise sab theek ho.

| Address | Status | Page kya dikhata hai |
|---|---|---|
| Ek trek, `/treks/chandni-pass` | 200 | Heading `Chandni Pass` aur text `3 days` |
| Cancel hua trek, `/treks/barfila-lake` | 200 | Heading `Barfila Lake` aur text `Called off: snow on the road` |
| Koi trek nahi, `/treks/neel-valley` | 404 | Heading `No such trek`, aur `/treks` ka link `See all treks` |
| Koi aur anjaan address, `/shop/boots` | 404 | Heading `Nothing at this address`, aur `/` ka link `Go to the first page` |

- Cancel hua trek abhi bhi hai: `calledOff` me wajah hai, aur log use padhna chahte hain.
- Address bar me wahi address rehta hai jo maanga gaya tha.
- Club ki hari patti upar bani rehti hai, anjaan trek ke liye bhi.
