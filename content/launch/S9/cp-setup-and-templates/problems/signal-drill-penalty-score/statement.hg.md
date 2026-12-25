Trainee station master signal drill ki practice karte hain. Har trainee ka attempts ka ek log hai, time ke kram me. Ek attempt me minute, drill number aur result hota hai: `PASS`, `FAIL` ya `JAM`.

Drill par ek `PASS` aate hi wo **cleared** gina jaata hai. Cleared drill ki penalty uske **pehle** `PASS` ka minute hai, plus us pass se pehle us drill ke har `FAIL` ke liye `f`. `JAM` matlab lever atak gaya tha, isliye wo kabhi kuch nahi jodta. Pehle pass ke baad ke attempts ignore hote hain. Jo drill kabhi clear nahi hua, wo kuch nahi jodta.

**Har trainee ke liye cleared drills ki ginti aur kul penalty print karo.** Trainees alag alag hain: ek log se doosre log me kuch nahi jaata.

Function `drillScore(f, attempts)` likho (Python aur C me: `drill_score`) jo ek trainee ke liye ho.
