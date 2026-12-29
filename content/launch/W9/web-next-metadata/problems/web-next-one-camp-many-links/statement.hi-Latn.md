**Har camp page, jaise `/camps/nashik`, ko apna title, description aur canonical address do**, `app/camps/[slug]/page.tsx` me. Links `?from=poster`, `?from=whatsapp` jaisi tail ke saath share hote hain, aur search har ek ko alag page samajhta hai. Root layout har title me ` · Raktdaan Camp` pehle se jodta hai aur site ka address jaanta hai: `https://raktdaan.example`.

- **Title:** town aur din. Nashik ke tab par `Nashik, 10 January · Raktdaan Camp` likha hai.
- **Description:** `Give blood at ` aur hall, full stop ke saath: `Give blood at Town Hall, Gangapur Road.`
- **Canonical address:** page apna address bina tail ke batata hai, jaise `https://raktdaan.example/camps/nashik`, visitor kahin se bhi aaya ho.
- **Ek hi read:** register `getCamp` ke calls ginta hai. Camp page ki ek visit me **ek** hi read lagta hai, jabki camp title aur page dono ko chahiye.
- **Hamesha naya:** office camp ka din kabhi bhi badal sakta hai. Agli visit par naya din title aur page dono me dikhta hai.
- **Aisa camp hai hi nahi:** jawab `404` hai, jaise abhi hai.

**Example.** `/camps/nashik?from=poster` ki ek visit ke baad `/api/reads` `{"reads": 1}` deta hai, aur page ka `<link rel="canonical">` `https://raktdaan.example/camps/nashik` hai.
