Sister Meera Satara me blood donation camp chalati hain. Unka page laptop par bana tha. Phone par do columns saath-saath dab jaate hain, aur laptop par call wali line map ke paas wala number hi dohrati hai. **`style.css` me page ko `720px` ke dono taraf sahi karo.** HTML pakka hai.

| | 720 px se kam | 720 px ya zyada |
|---|---|---|
| `.call-strip`, call wali peeli line | dikhti hai | nahi dikhti |
| `.map-panel`, map aur raasta | nahi dikhta | dikhta hai |
| `.details` aur `.bring`, `.camp` ke do hisse | ek ke neeche ek, `.details` pehle, dono `.camp` jitne chaude | saath-saath, `.bring` right me |

- Saath-saath hone par `.bring` `260px` chauda hai aur baaki jagah `.details` leta hai.
- `.details` aur `.bring` ke beech har width par `20px` jagah hai.
- Jo nahi dikhta, uski khaali jagah bhi nahi bachti. Page ke baaki hisse `20px` door rehte hain, jaise abhi hain.
- Page kabhi sideways scroll nahi karta, 320 px se upar kisi bhi width par.

Example: 719 px par call wali line dikhti hai, map nahi. Theek 720 px par map dikhta hai, call wali line nahi. Aisi koi width nahi jahan dono dikhein, ya dono gayab hon.
