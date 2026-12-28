Search me camp ka thank-you page milta hai, par Alibag ka camp nahi. Search engines ko batao ki kya hai, kya private hai, aur kya list me nahi aana chahiye. Site ka address `lib/camps.ts` ke `SITE` me hai.

1. **`app/sitemap.ts`** `/sitemap.xml` par jawab deta hai. Usme home page aur har us camp ka ek page hai jo `open` hai, jaise `https://raktdaan.example/camps/nashik`. Har ek poora address hai. Camp ke saath `lastModified` bhi hai, yaani `changed` ka din. List me aur kuch nahi hai.
2. **`app/robots.ts`** `/robots.txt` par jawab deta hai. Ye har user agent ke liye hai, `/desk/` ko mana karta hai aur kisi cheez ko nahi, aur sitemap ka poora address batata hai.
3. **`app/thanks/page.tsx`** log register karne ke baad dekhte hain. Ye search me nahi aana chahiye, isliye uska metadata robots se kehta hai ki ise index na karein. Aur koi page aisa nahi kehta.

**Example.** `/robots.txt` me ye lines bhi hain:

```
User-Agent: *
Disallow: /desk/
Sitemap: https://raktdaan.example/sitemap.xml
```

Satara ka camp abhi plan me hai, aur uska page `404` deta hai. Isliye sitemap me teen addresses hain, aur Satara unme nahi hai.
