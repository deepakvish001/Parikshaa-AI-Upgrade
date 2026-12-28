Station Road stand par line ka pehla auto agli sawari leta hai. Buttons abhi kuch nahi karte. **`stand.jsx` me component `Stand` ko chalao.** Baaki files fixed hain. Texts, classes aur ids `count` aur `panel` waise hi rakho.

- **Driver ka naam** us driver ko `#panel` me kholta hai. Uske button par `aria-pressed="true"` hota hai, baaki sab par `"false"`. Koi khula na ho to panel kehta hai `Choose a driver`.
- **Trip done** ek trip jodta hai aur driver ko line ke aakhir me bhejta hai. Jo khula tha wahi khula rehta hai; koi nahi tha to koi nahi khulta.
- Panel ka **Go off duty** badalkar **Go on duty** ho jaata hai, aur phir wapas. Line me driver ki jagah wahi rehti hai. Jo driver off duty hai uska **Trip done** disabled hota hai.
- **Leaves the stand** driver ko line se nikaalta hai aur panel band karta hai.
- Line aur panel ek driver ke baare me hamesha ek hi baat kehte hain: `On duty, 1 trip` ya `Off duty, 3 trips`.
- `#count` line ke autos ginta hai: `Autos: 5, on duty: 4`.
- **New day** line ko `drivers.js` jaisi wapas laata hai, aur koi khula nahi hota.

**Example.** Salim Khan ko kholo: panel kehta hai `On duty, 2 trips`. Unka Trip done dabao: wo line me sabse peeche khade hain, aur panel ab bhi unhe hi dikhata hai, ab `On duty, 3 trips` ke saath.
