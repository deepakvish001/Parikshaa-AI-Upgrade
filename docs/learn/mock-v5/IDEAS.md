# Design v5: 5 ideas (kadam 1, 26 Dec 2026)

Status: **owner ke chunav ka intezaar.** Tracker row 165. Abhi koi screen nahi bani. Owner jo ideas chune, sirf wahi
banenge. Ye sirf mock hai, `packages/` ko haath nahi lagega. Screens ka asli data: [DATA.md](DATA.md).

## Paanch ideas

### 1. Time Table (safe, light)

- **Idea:** college ka time table. Aaj ki shaam naap ke hisaab se bani hai: 30 min ka kaam 15 min wale se dugna uncha. Sabse upar: "4 things left, about 105 min".
- **Navigation:** phone par neeche 5 tab, computer par upar ek line. Side bar aur right rail nahi.
- **Rang aur font:** safed, neeli-kaali syaahi, aur logo ka neela sirf "abhi" wale bhare block par. Atkinson Hyperlegible Next + Atkinson Hyperlegible Mono.
- **Khaas pal:** kaam poora hua to uska block band hota hai, baaki upar khisakte hain aur "105 min left" "75 min left" ban jaata hai.

### 2. OMR Sheet (confident, light)

- **Idea:** NEET aur coaching test wali OMR sheet. Khaali gola = baaki, bhara gola = aapne kiya. Streak = hafte ke 7 gole, aaj wala khaali.
- **Navigation:** sheet ke kinare wale kaale nishaan hi menu hain, har ek ke saath shabd. Computer par baayein kinare, phone par upar ek patti.
- **Rang aur font:** chhapa hua gulaabi kaagaz, magenta sirf chhapi lakeeron ke liye, kaala sirf aapke kaam ke liye. Archivo + Sometype Mono.
- **Khaas pal:** Submit par har test ka gola ek ek karke bharta hai aur saamne tick lagta hai. Pehla galat test cross ke saath khulta hai, uske baad wale khaali rehte hain: "not run".

### 3. Dry Run (confident, dark)

- **Idea:** lab exam wali dry run table poore app ka dhaancha hai. Har screen par ek hi "abhi wali line" hoti hai. Upar ho chuki lines apne nateeje ke saath, neeche aane wali.
- **Navigation:** neeche ek bada button jo likh kar batata hai ki kya hoga ("Start: Pair with target sum", "Next step"). Uske baaju me "Go to", jisse 5 jagah khulti hain. Computer par paanchon hamesha dikhti hain.
- **Rang aur font:** gehra teal, kaala nahi. Abhi wali line ulti: halki patti, gehra text. Hanken Grotesk + Martian Mono.
- **Khaas pal:** "Next step" dabao to code ki line, dono pointer, variable aur English ka vaakya ek saath badalte hain.

### 4. Roll Call (bold, light)

- **Idea:** class khud algorithm bankar khadi hai, har student ki peeth par ek number. Array = line, stack = patli gali, queue = mess ki line, hash map = hostel ke kamre. Today bhi ek line hai: agla kaam sabse aage aur sabse bada.
- **Navigation:** maidan ka naksha. Today par 5 jagah maidan me bani hain; andar ke screens par ek "Ground" button wapas laata hai. Computer par paanchon naam maidan ki line par likhe hain.
- **Rang aur font:** peela maidan, safed line, kaale aakaar. Code aur lamba text hamesha safed par. Lexend + Reddit Mono.
- **Khaas pal:** two pointers me do log dono siron se andar chalte hain. Jo number bahar hua wo baith jaata hai, aur aakhir me sahi jodi haath uthati hai.

### 5. Fill in the Blank (confident, light)

- **Idea:** khaali jagah bharo. Today ek vaakya hai: "I have [30 min]. I will fix [Pair with target sum]." Blank dabao to samay ya kaam badlo. Neeche doosra vaakya: "[1] of [5] done today."
- **Navigation:** upar pehla blank hi menu hai: "Go to [Today]". Dabao to 5 bade shabd khulte hain. Computer par paanchon shabd usi line me hamesha dikhte hain.
- **Rang aur font:** beech ka grey aur kaali syaahi; bhara hua blank safed. Rang sirf nateeje par aata hai (accepted ya wrong). Anek Latin (Mumbai ki type foundry) + Red Hat Mono. Icon ki jagah shabd.
- **Khaas pal:** `sum = a[l] + a[r]` me naam ki jagah value bharti hai: `a[0] + a[6]`, phir `2 + 23`, phir `25`. Usi pal wahi khaane array me bhi nishaan paate hain.

## Farq ek nazar me

| | Phone ka menu | Layout | Zameen | Icon | Tasveer | Motion |
|---|---|---|---|---|---|---|
| 1 Time Table | Neeche 5 tab | Samay ke naap ke block | Safed | Bhare, saade aakaar | Ghadi ki phaank = kitne minute | Block band, baaki upar |
| 2 OMR Sheet | Upar chhapi patti | Patle column, bareek lakeer | Chhapa gulaabi | Chaukor khaane me akshar | Number wale gole | Syaahi bharna |
| 3 Dry Run | Ek bada button + "Go to" | Table, ek line ulti | Teal (dark) | Seedhe kone wale nishaan | Memory ke khaane | Seedha kadam, bina easing |
| 4 Roll Call | Maidan ka naksha + "Ground" | Khula maidan, dabbe nahi | Peela | Upar se dikhte aakaar | Bina chehre wale log | Chalna, baithna |
| 5 Fill in the Blank | Upar ek blank | Ek ya do bade vaakya | Beech ka grey | Koi nahi, shabd | Bade number aur shabd | Shabd ki jagah value |

## Har idea ka khatra

1. **Time Table:** sabse kam alag. Google Calendar jaisa na lage, isliye ghante ki grid aur gol dabbe nahi.
2. **OMR Sheet:** magenta laal ke paas hai. Isliye galat hamesha kaale cross aur shabd "Wrong" se dikhega, rang se nahi.
3. **Dry Run:** IDE ki theme jaisa lag sakta hai. Isliye mono font sirf code aur number par.
4. **Roll Call:** sabse zyada drawing ka kaam. Mascot ya Duolingo jaisa na lage, isliye chehra nahi.
5. **Fill in the Blank:** lambi list (hazaaron problems) ke liye sabse mushkil. Phone par menu ek tap door hai.

## Sab par ek jaisa

- Menu ke 5: **Today, Learn, Practice, Contests, More.** Search har screen par. Career aur My space "More" ke andar.
- Tag: Easy, Medium, Hard ek, do, teen patti + shabd; topic, company, New, Plus ka apna nishaan + shabd. Sirf rang kabhi nahi.
- Workspace me phone par menu nahi, warna keyboard khulne par editor ke liye jagah nahi bachti.
- Galat jawab poori screen laal nahi karta: fail hua test aur code dono dikhte rehte hain.
- Har idea light aur dark dono me banega. Upar wali zameen uska mukhya roop hai.
- Har khaas pal bina motion ke, ruki hui tasveer me bhi samajh aayega.

## Jo ideas hataye

- **Geometry Box:** compass se binary search ka mid. Compass 0 se 9 ka beech 4.5 dikhata hai, code 4 leta hai, to galat seekh jaati. Stack, SQL aur hash map ke liye kuch nahi tha. Jagah "Roll Call" ne li.
- **Viva (ek sawaal, do jawab):** Typeform aur chatbot jaisa lagta, aur galat jawab par laal screen Kahoot jaisi. Jagah "Fill in the Blank" ne li.
