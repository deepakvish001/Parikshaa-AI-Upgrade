Log Narmada Night Express ke chart me apna naam dhoondhte hain. Kuch berths ke baad kisi ko yaad nahi rehta ki wo kaunsa coach padh rahe hain. **`style.css` me aisa karo ki har coach ka naam tab tak nazar me rahe jab tak uski berths guzarti hain.**

HTML pakka hai. Har coach ek safed card `.coach` hai, jisme peeli heading `.coach-name` hai aur phir uski rows, `.berth`. Neela bar `.top` bana hua hai, `56px` ooncha.

- Scroll se pehle har naam apne card ke upar hota hai.
- Jab uska card upar scroll hota hai, to naam neele bar ke theek neeche ruk jaata hai, screen ke upar se `56px` par, aur berths uske peeche se guzarti hain.
- Naam apna card kabhi nahi chhodta: S1 apne card ke saath chala jaata hai, aur uski jagah S2 le leta hai.
- Cards ke `18px` ke gol kone rehte hain. Unse na peeli heading bahar nikalti hai, na aakhri berth.
- Cards ke beech ki `28px` jagah rehti hai.
- Ye sab 320 px se upar har width par sahi hai, aur page kabhi sideways scroll nahi karta.

`style.css` me jo lines pehle se hain, unhe bhi badal sakte ho. Unme se ek tumhara raasta rok rahi hai.

Example: phone par S1 ki berth 9 screen ke beech me ho, to peeli S1 patti neele bar se theek neeche lagi hoti hai.
