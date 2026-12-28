Har camp ka ek page hai, jaise `/camps/nashik`. Sabka title ek hi hai, aur log unhe tail ke saath bhejte hain: `?from=poster`, `?from=whatsapp`. Phir search har tail ko alag page samajh leta hai.

`app/camps/[slug]/page.tsx` me kaam karo. Root layout har title me ` · Raktdaan Camp` pehle se jodta hai, aur site ka address jaanta hai: `https://raktdaan.example`.

- **Title:** town aur din. Nashik ke tab par `Nashik, 10 January · Raktdaan Camp` likha hota hai.
- **Description:** `Give blood at ` aur hall, full stop ke saath: `Give blood at Town Hall, Gangapur Road.`
- **Canonical address:** page apna address bina kisi tail ke batata hai, jaise `https://raktdaan.example/camps/nashik`, visitor kahin se bhi aaya ho.
- **Ek hi read:** register ginta hai ki `getCamp` kitni baar call hua. Camp ke page ki ek visit me **ek** hi read lagta hai, jabki camp title ko bhi chahiye aur page ko bhi.
- **Hamesha naya:** office camp ka din kabhi bhi badal sakta hai. Agli visit par naya din dikhta hai, title me bhi aur page par bhi.
- **Aisa camp hai hi nahi:** jawab `404` hai, jaise abhi hai.

**Example.** `/camps/nashik?from=poster` ki ek visit ke baad `/api/reads` `{"reads": 1}` deta hai, aur page ka `<link rel="canonical">` `https://raktdaan.example/camps/nashik` hota hai.
