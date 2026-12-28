Kausani ki pahaadi par school ka telescope motor se ghoomta hai. Dial bana hua hai, par keys use hilati nahi. **`aim-panel.jsx` ke component `AimPanel` me arrow keys ko chalao.** Baaki files fixed hain.

`AimPanel` ko `aim` milta hai, yaani wo jagah jahan nishana hai, aur `onMove`. `onMove(across, up)` ko batao ki kitna chalna hai: `onMove(1, 0)` ek kadam right hai, `onMove(0, -1)` ek kadam down. Page nishane ko har taraf 20 ke andar rakhta hai.

Jab focus panel `Telescope aim` par ho:

- Har arrow key nishane ko apni taraf **ek** kadam chalati hai. **Shift** daba ho to **paanch**.
- Page khisakta **nahi**. Neeche wali line me `Page: at the top` hi likha rehta hai.
- Baaki har key apna roz ka kaam karti hai. **Tab** aage note par jaata hai.

Field `Note for the log` panel ke andar hai. **Usme dabayi keys nishane ko kabhi nahi hilati**, aur wahan arrows caret ko chalate hain, jaise har field me.

Panel ke `role`, `aria-label` aur `tabIndex`, aur label ke saath field, waise hi rakho.

**Example.** ArrowRight teen baar dabao, phir Shift ke saath ArrowUp ek baar: dial par `Across 3, up 5` aur `In view: Rohini` aata hai.
