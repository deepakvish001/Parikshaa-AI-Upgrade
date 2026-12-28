Lata ne apni housing society ke liye ye notice likha. Do lines jo sirf uske liye hain, sabko dikh rahi hain. Aur kuch tayyar lines gayab hain.

**Comment** ek note hai jo file me rehta hai par page par nahi dikhta. Wo `<!--` se shuru hota hai aur `-->` par khatam:

```html
<!-- <p>Ask Ravi for the hall key.</p> -->
<p>The exam is on Monday.</p>
```

Page par sirf exam wali line dikhti hai. Dono nishaanon ke beech sab kuch chhup jaata hai, tags bhi.

**`index.html` ko theek karo:**

- **Do lines chhupao.** `Lata: ask the cleaner for a lower price.` aur `Lata: print this on yellow paper.` Har poori line ko, uske `<p>` tags ke saath, apne alag comment me rakho. Unhe delete mat karo.
- **Ek line wapas lao.** `Drinking water is kept at Gate 2.` ab tayyar hai. Uske aas-paas ke dono nishaan hata do.
- **Ek comment band karo.** Phone number wala note `->` par khatam hota hai. Wo ant ka nishaan nahi hai, isliye browser uske baad sab kuch chhupa deta hai. Use `-->` par khatam karo.

Baaki saare shabd aur order waise hi rakho.

Notice ke neeche ki gehri line `notes.js` likhta hai. Wo tumhari file ke comments ginta hai. Kaam poora hone par wahan `Hidden notes in this file: 3` likha hoga, aur notice me paanch lines hongi.

Chhupa hua matlab secret nahi: koi bhi page ka source khol sakta hai, jo yahi file hai, aur tumhare comments padh sakta hai. Wahan password kabhi mat likho.
