**Teen complaints ki wajah dhoondho aur theek karo**, `app/` aur `components/` ki khuli files me.

**Farida, news desk:** "Maine News desk page par ek notice lagaya: Tekdi me 2 se 4 paani nahi aayega. Wahan meri list me hai, par front page par nahi, reload karne par bhi, doosre computer par bhi aur bahut der baad bhi. Jo agla insaan page khole use wo dikhna chahiye."

**Sanjay, ek reader:** "Maine front page par apna ward Ghat chuna, agle din bhi Ghat tha. Par tab se page kholte hi jhilmilata hai, aur browser console me laal error hai. Pehli baar aisa nahi tha. Page chupchaap mere ward par khulna chahiye."

**Lata, jo radio par Town board padhti hai:** "Page har baar aadhe second se zyada leta hai. Town office ke har jawab me 150 ms lagte hain, aur wo hamare das sawaalon par ek saath kaam kar sakta hai. To page kareeb 150 ms me aana chahiye. Wards ke boards bhi slow lagte hain."

**Site ke rules**, jo tumhare change ke baad bhi chalne chahiye:

- `/` saare notices dikhata hai, sabse naya upar. Desk notice lagaye ya hataye, to agle visitor ko sahi list dikhti hai.
- `/` din me 40,000 baar khulta hai. `/` ka visit notice store tabhi padhta hai jab pichhle visit ke baad koi notice lagaya ya hataya gaya ho.
- Server `/` ke liye jo HTML bhejta hai, usme har notice hota hai, bina scripts wale readers ke liye.
- `/` par **Your ward** isi browser me yaad rehta hai, har ward ke liye aur `All wards` ke liye bhi. Jis ward me notice nahi, wahan `No notices for Tekdi` likha hai.
- `/town` town office se chaar sawaal poochta hai aur `/town/ghat` teen. Har visit par naye sire se, aur ek page ke liye koi sawaal do baar nahi.

`GET /api/reads` batata hai ki server start hone ke baad kya hua. Start ke baad `/town` ka ek visit ho, to jawab ye hona chahiye:

`{"noticeReads": 0, "asked": 4, "mostAtOnce": 4}`

`noticeReads` notice store ke reads ginta hai, `asked` town office se pooche sawaal, aur `mostAtOnce` wo zyada se zyada sawaal jin par office ne ek hi pal me kaam kiya. Start ke baad `/town/ghat` ka ek visit ho, to `asked` aur `mostAtOnce` 3 hone chahiye.
