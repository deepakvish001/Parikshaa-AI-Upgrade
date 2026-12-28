Tum Nadipur Today join karte ho, aur teen complaints intezaar kar rahi hain. Code abhi tak kisi ne nahi dekha.

**Farida, news desk:** "Nau bajkar das minute par maine News desk page par ek notice lagaya: Tekdi me 2 se 4 paani nahi aayega. Wahan meri list me wo hai. Front page par nahi hai. Maine wo page dobara load kiya, doosre computer par dekha, lunch tak ruki. Main chahti hoon ki jo bhi agla insaan page khole, use wo dikhe."

**Sanjay, ek reader:** "Maine front page par apna ward chuna, Ghat. Agle din bhi Ghat hi tha, aur ye mujhe achha laga. Par tab se page kholte hi jhilmilata hai, aur mere bhatije ne browser ke console me laal error dekha. Pehli baar aisa kuch nahi tha. Main chahta hoon ki page chupchaap mere ward par khule."

**Lata, jo radio par Town board padhti hai:** "Page aadhe second se zyada leta hai, har baar. Maine town office ko phone kiya. Unke har jawab me 150 ms lagte hain, aur wo hamare das sawaalon par ek saath kaam kar sakte hain. To main chahti hoon ki page kareeb 150 ms me aa jaaye. Wards ke boards bhi slow lagte hain."

**Wajah dhoondho aur theek karo**, `app/` aur `components/` ki khuli files me.

**Site ke rules**, jo tumhare change ke baad bhi chalne chahiye:

- `/` saare notices dikhata hai, sabse naya upar. Desk koi notice lagaye ya hataye, to agle visitor ko sahi list dikhti hai.
- `/` din me 40,000 baar khulta hai. `/` ka visit notices ka store tabhi padhta hai jab pichhle visit ke baad koi notice lagaya ya hataya gaya ho.
- Server `/` ke liye jo HTML bhejta hai, usme har notice hota hai, un readers ke liye jinke browser me scripts nahi chalti.
- `/` par **Your ward** isi browser me yaad rehta hai, har ward ke liye aur `All wards` ke liye bhi. Jis ward me notice nahi, wahan `No notices for Tekdi` likha hota hai.
- `/town` town office se chaar sawaal poochta hai aur `/town/ghat` teen. Har visit par naye sire se pooche jaate hain, aur ek page ke liye koi sawaal do baar nahi poocha jaata.

`GET /api/reads` batata hai ki server start hone ke baad kya hua. Start ke baad `/town` ka ek visit ho, to jawab ye hona chahiye:

`{"noticeReads": 0, "asked": 4, "mostAtOnce": 4}`

`noticeReads` notices ke store ke reads ginta hai, `asked` town office se pooche gaye sawaal. `mostAtOnce` sabse zyada sawaal hain jin par office ne ek hi pal me kaam kiya. Start ke baad `/town/ghat` ka ek visit ho, to `asked` aur `mostAtOnce` 3 hone chahiye.
