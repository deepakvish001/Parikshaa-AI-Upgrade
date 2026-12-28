Ek market ki dukaanon ke internet par naam hain. Computer ko `192.0.2.10` jaisa **address** chahiye, isliye wo naam ko **DNS** mein dhoondhta hai, jo internet ki naam wali kitaab hai. Yahan do tarah ke records kaam aate hain:

- `A name address`: is naam ka address ye hai.
- `CNAME name othername`: ye naam bas `othername` ka doosra naam hai; jawab wahi hai jahan `othername` le jaata hai. Jis dukaan ko naya naam mila, wo purana naam aise hi rakhti hai.

**Function `answerNames(records, names)` likho.** `records` ek array hai jisme `[type, name, value]` kitaab ke order mein hain, sab strings. `names` un naamon ka array hai jo log poochte hain. Ek array return karo jisme har pooche gaye naam ke liye ek string ho:

- Jab tak naam ka `CNAME` record hai, uske doosre naam par jao. Jab `A` records wale naam par pahuncho, to jawab uske **saare** addresses hain, records ke order mein, beech mein ek space.
- Agar aise naam par pahuncho jiska koi record hi nahi, to jawab `not found` hai.
- Agar raasta kisi aise naam par laut aaye jahan se wo pehle guzar chuka hai, to wo kabhi khatam nahi hoga: jawab `loop` hai.

Naam compare karte waqt **capital aur small letters ka farq nahi dekha jaata**, aur naam ke ant mein ek dot se yahan kuch nahi badalta: `Tea.example.` aur `tea.example` ek hi naam hain. Ye har naam ke liye hai, records mein bhi aur sawaalon mein bhi. Records kisi bhi order mein aa sakte hain. Ek naam ka ya to ek `CNAME` record hota hai ya kitne bhi `A` records, dono kabhi nahi, aur wahi address do baar kabhi nahi.

Function ke aas paas ka program input padhta hai aur tumhari strings print karta hai, har line mein ek.
