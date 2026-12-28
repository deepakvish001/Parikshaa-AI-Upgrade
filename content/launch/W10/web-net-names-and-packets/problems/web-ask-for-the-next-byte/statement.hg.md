Ek purani film reel ki copy strips mein banti hai, aur strips archive tak kisi bhi kram mein pahunchti hain. Kuch do baar aati hain, aur kuch pehle se rakhi strip ke upar chadhti hain. Har strip ke baad archive ek number wapas likhta hai: "yahan se aage ki film mujhe abhi chahiye."

**TCP** receiver data ke saath yahi karta hai. Har byte ka ek number hai, aur bytes bina tute aage gine jaate hain. Ek **segment** `start length` ye bytes laata hai: `start`, `start + 1`, …, `start + length − 1`.

- Receiver ke paas number `first` se pehle ka har byte pehle se hai, aur kuch nahi.
- Jo byte aata hai wo use rakhta hai, gap ke peeche wala bhi. Dobara aaya byte kuch nahi badalta.
- Har segment ke baad wo us **agle byte ka number** bhejta hai **jo use abhi chahiye**: `first` se aage ka sabse chhota number jiska byte uske paas nahi hai.
- Usse bade number ke kuch bytes pehle se aa chuke ho sakte hain. Wo **gap ke peeche wait karte hain**.

**`askNext(first, segments)` likho.** `segments` pairs `[start, length]` ka array hai, aane ke kram mein. Har segment ke liye ek pair `[next, waiting]` wala array return karo: us segment ke baad receiver kaunsa number bhejta hai, aur us waqt kitne alag bytes gap ke peeche wait kar rahe hain.

Ye chhota roop hai. Asli TCP mein 2^32 − 1 ke baad numbers phir 0 se shuru hote hain, receiver ke paas jagah seemit hoti hai, aur wo kam baar bhi jawab de sakta hai. Yahan aisa kuch nahi hota.

Function ke aas paas ka program input padhta hai aur tumhare pairs print karta hai.
