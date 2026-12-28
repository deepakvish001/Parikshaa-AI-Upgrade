Devgaon me paani ki chhah tanks hain. Litres har subah naape jaate hain, par page par har tank khaali dikhti hai. **`script.js` likho** taaki har tank apna paani dikhaye.

Har tank class `tank` wala ek element hai. `data-litres` abhi ka paani hai, `data-holds` wo jitna usme zyada se zyada aata hai.

Har tank ke liye:

- Nikaalo ki wo kitne percent bhari hai, sabse paas ke poore number tak round karke. Tez baarish ke baad naap capacity se zyada bhi aa sakta hai. Tab wo `100%` hai, zyada kabhi nahi.
- Tank ke andar ka element `.percent` yahi batata hai, jaise `62%`.
- Tank par `--level` ko wahi value do, jaise `62%`. `--level` style sheet ka ek variable hai: `style.css` paani utna hi ooncha banata hai.
- **25 percent se kam** ho to tank par `--water` ko `orangered` bhi karo. 25 percent ya usse upar `--water` ko mat chhuo, paani neela rahega.

**Ek baat ka dhyaan.** `script.js` `<head>` me load hoti hai, aur tum ise badal nahi sakte. Wo browser ke `<body>` padhne se pehle chalti hai, isliye us waqt page par koi tank nahi hai. Tumhara kaam tab tak ruke jab tak poora page padh na liya jaye.

**Example.** School tank me 2000 me se 1240 litres hain: `62%`, neela. Anganwadi tank me 500 me se 90 litres hain: `18%`, orange-red.
