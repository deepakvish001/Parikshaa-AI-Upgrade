Assi ghat par ek board batata hai ki seedhiyon par abhi kaunsi naav khadi hai. Uske texts kal haath se likhe gaye the, aur aaj unme se kuch galat hain. **`ghat-board.jsx` me component `GhatBoard` ko aisa banao ki wo apne texts `boat` se le.** Baaki files fixed hain. Tags aur classes waise hi rakho.

`boats.js` tumhe object `boat` deti hai, aur starter use pehle se import karta hai. Usme `name` hai, `time` hai, bachi hui `seats` hain, aur ek insaan ka `fare` rupaye me hai.

JSX me braces ke andar JavaScript likhte hain, aur uski value page par aati hai: `<p>Fare: ₹{boat.fare}</p>` dikhata hai Fare: ₹40. Braces ke andar hisaab bhi kar sakte ho.

Board par ye dikhta hai:

- `<h2>` me: naav ka naam
- `.time` me: samay
- `.seats` me: `Seats left: 12`, aur koi seat na bachi ho to bhi `Seats left: 0`
- `.family` me: `Family of four: ₹160`, yaani chaar logon ka fare

Button **Next boat** ghat par doosri naav laata hai aur board phir se banata hai. Teesri naav ke baad pehli wapas aati hai. Button bana hua hai, `main.jsx` padhna zaroori nahi.

**Example.** Pehli naav hai `Ganga Lehar`, `6:15 am`, `Seats left: 12`, `Family of four: ₹160`. Next boat ke baad `Moti Rani` aati hai, apne samay, seats aur daam ke saath.
