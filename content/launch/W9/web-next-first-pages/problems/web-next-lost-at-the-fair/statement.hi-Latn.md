**`app/not-found.tsx` banao** taaki galat address par sookha "404" nahi, madad wala page dikhe. Next.js me ye file, seedhe `app` folder me, **har us address par dikhti hai jiska page nahi**. Ye page jaisa component export karti hai, aur layout uske aas-paas rehta hai. Server ab bhi status 404 deta hai, taaki search engine use list na karein.

**`app/not-found.tsx` banao.** Wo ek `<main>` me ye dikhaye:

- main heading `No stall at this address`
- sentence `Please check the address, or start again from the gate.`
- picture `public/empty-loom.svg` ek `<img>` me, alt text `An empty loom` ke saath
- link `Back to the fair`, jo `/` par le jaaye

Picture taiyaar hai. Folder `public` me wo files hoti hain jo browser maang sakta hai, aur folder ka apna naam **address me nahi aata**: `public/empty-loom.svg` ka address `/empty-loom.svg` hai.

**Example.** `/stall-99` aur `/halls/silk/stall/99` dono par menu, picture, heading, sentence aur link dikhte hain. Jo pages hain wo waise hi rehte hain: `/halls/silk` status 200 deta hai.

`app/globals.css` me `<main>` ke liye `lost` naam ki class hai. Chaho to use karo.
