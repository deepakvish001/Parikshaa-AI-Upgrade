**Teen files poori karo taaki weather post se poochne wala page `/weather` apni teen failures sambhale.** Abhi har ek par khaali page aata hai.

**`app/weather/page.tsx`.** Raat me post band hota hai. Tab `lib/post.ts` ka `askPost()` `{"open": false, "opensAt": "6:00"}` deta hai. Ye aam jawab hai: heading `Weather at the pass` ke neeche `The post opens at 6:00` likha hai, aur koi button nahi.

**`app/weather/error.tsx`.** Line tooti ho to `askPost()` fail hota hai. Tab page heading `The line to the post is down` aur button `Try again` dikhata hai. Club ki hari patti links ke saath bani rehti hai.

- Button post se phir poochta hai. Line theek ho to page reload hue bina mausam aa jaata hai.
- Line abhi bhi tooti ho to message rehta hai, aur phir try kar sakte hain.
- Error ka apna message sirf office ke liye hai.

**`app/global-error.tsx`.** Hari patti ki line root layout padhta hai. Wo fail ho to site ka koi page draw nahi ho sakta, aur koi `error.tsx` madad nahi karta. Apna poora page dikhao, English me (`lang="en"`), heading `Our site has a problem` aur button `Try again` ke saath, jo gadbad door hote hi site wapas laata hai.

Try karne ke liye: `POST /desk`, `{"line": "down"}`, `{"open": false}` ya `{"board": "fallen"}` ke saath.
