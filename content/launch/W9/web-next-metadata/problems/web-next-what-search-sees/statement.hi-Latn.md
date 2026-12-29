**Search engines ko batao ki site me kya hai, kya private hai aur kya list nahi hona chahiye.** Site ka address `lib/camps.ts` ke `SITE` me hai.

1. **`app/sitemap.ts`** `/sitemap.xml` par jawab deta hai. Usme home page aur har `open` camp ka ek page hai, jaise `https://raktdaan.example/camps/nashik`. Har ek poora address hai. Camp ke saath `lastModified` bhi hai, yaani `changed` ka din. Aur kuch list me nahi.
2. **`app/robots.ts`** `/robots.txt` par jawab deta hai. Ye har user agent ke liye hai, sirf `/desk/` ko mana karta hai, aur sitemap ka poora address batata hai.
3. **`app/thanks/page.tsx`** register karne ke baad dikhta hai. Ye search me nahi aana chahiye, isliye uska metadata robots se index na karne ko kehta hai. Aur koi page aisa nahi kehta.

**Example.** `/robots.txt` me ye lines bhi hain:

```
User-Agent: *
Disallow: /desk/
Sitemap: https://raktdaan.example/sitemap.xml
```

Satara ka camp abhi plan me hai, aur uska page `404` deta hai. Isliye sitemap me teen addresses hain, Satara ke bina.
