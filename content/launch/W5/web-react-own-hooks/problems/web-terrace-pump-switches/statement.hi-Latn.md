Society ki chhat par teen switch hain. Water pump apna on ya off khud yaad rakhta hai, aur chalta hai. Tank light aur lift room fan pehle se `useSwitch` naam ka hook bulate hain, par wo hook abhi khaali hai, isliye unke buttons kuch nahi karte.

**`useSwitch` ko `use-switch.js` me likho, aur use `water-pump.jsx` me bhi lagao**, wahan ki state ki jagah. Baaki files fixed hain. Pump ke texts, ids aur classes waise hi rakho.

`const { on, flip, turnOff } = useSwitch(startsOn)`

- `startsOn` ya `true` hai ya `false`. Na do to switch off se shuru hota hai.
- `on` ya `true` hai ya `false`.
- `flip` switch ko on se off, ya off se on karta hai. Ek hi click me do flip use wapas wahin le aate hain jahan wo tha.
- `turnOff` use off karta hai. Jo switch off hai wo off hi rehta hai.

Page `flip` aur `turnOff` ko seedha apne buttons ko deta hai: `onClick={flip}`.

Har switch ki apni state hai: ek par click karne se doosra kabhi nahi hilta.

**Example.** Page khulta hai to pump `Off`, light `On` aur fan `Off` hai. Light ko flip karo: wo `Off` hai, phir flip karo: `On`. **Test the switch** fan ko do baar flip karta hai, aur fan ab bhi `Off` hai.
