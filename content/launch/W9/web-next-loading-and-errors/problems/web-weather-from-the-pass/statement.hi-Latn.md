`/weather` page pass par lage weather post se poochta hai. Teen cheezein galat ho sakti hain, aur aaj har baar visitor ko khaali page milta hai. **Ye files poori karo:**

**`app/weather/page.tsx`.** Raat me post band hota hai. Tab `lib/post.ts` ka `askPost()` jawab deta hai `{"open": false, "opensAt": "6:00"}`. Ye ek aam jawab hai: heading `Weather at the pass` ke neeche `The post opens at 6:00` likha hai, aur koi button nahi.

**`app/weather/error.tsx`.** Line tooti ho to `askPost()` fail hota hai. Tab page heading `The line to the post is down` aur button `Try again` dikhata hai. Club ki hari patti apne links ke saath bani rehti hai.

- Button post se phir poochta hai. Line theek ho gayi ho to page dobara load hue bina mausam aa jaata hai.
- Line abhi bhi tooti ho to message rehta hai, aur phir se koshish ki ja sakti hai.
- Error khud jo kehta hai wo sirf office ke liye hai.

**`app/global-error.tsx`.** Hari patti ki line root layout padhta hai. Wo fail ho jaaye to site ka koi page draw nahi ho sakta, aur koi `error.tsx` madad nahi karta. Apna ek poora page dikhao, English me (`lang="en"`), heading `Our site has a problem` aur button `Try again` ke saath, jo gadbad door hote hi site wapas laata hai.

Aazmaane ke liye: `POST /desk`, `{"line": "down"}`, `{"open": false}` ya `{"board": "fallen"}` ke saath.
