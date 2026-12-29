**`script.js` likho** taaki chhah water tanks apna paani dikhayen.

Har tank class `tank` wala element. `data-litres` abhi ka paani, `data-holds` max capacity.

Har tank ke liye:

- Kitne percent bhari hai, nearest whole number tak round. Capacity se zyada naap ho to `100%`, zyada nahi.
- Andar ka `.percent` yahi dikhaye, jaise `62%`.
- Tank par `--level` wahi value, jaise `62%`. Ye style sheet variable hai: `style.css` paani utna ooncha banata hai.
- **25 percent se kam** ho to `--water` `orangered`. 25 ya zyada par `--water` mat chhuo, paani neela.

`script.js` `<head>` me load hoti hai, badal nahi sakte. Wo `<body>` padhne se pehle chalti hai, to us waqt koi tank nahi. Kaam poora page padhne tak ruke.

**Example.** School tank 2000 me se 1240 litre: `62%`, neela. Anganwadi 500 me se 90: `18%`, orange-red.
