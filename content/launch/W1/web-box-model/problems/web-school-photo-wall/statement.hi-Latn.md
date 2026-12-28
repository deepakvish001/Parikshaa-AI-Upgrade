Class 9 year book ke liye photos chunti hai. `.tile` dabane se chuni jaati hai: `page.js` uska `aria-pressed` `"true"` kar deta hai, aur agli baar `"false"`. Par ye dikhta nahi, aur phone par photos lambi pattiyan hain. **`style.css` me har `.photo` ko `aspect-ratio: 4 / 3` se shape do, aur dono rings `outline` se banao.**

Tumhe ye chahiye:

- `aspect-ratio: 16 / 9` box ko shape deta hai: 16 chauda, 9 ooncha. Ye tab chalta hai jab box ki width ho par apni `height` na ho.
- `outline` `border` jaisa likha jaata hai, par page ke upar banta hai, jagah nahi leta. `outline-offset` box se uski doori hai.
- `:focus-visible` wo element hai jis tak keyboard pahuncha hai.

1. **Shape.** Har `.photo` har screen width par 4 chaudi aur 3 oonchi hai.
2. **Chuni hui.** Jab tak tile chuni hui hai, uske `.photo` par solid outline hai, `4px` moti, `rgb(200, 30, 90)` me, photo se sati hui.
3. **Keyboard.** Keyboard se pahunchi `.tile` par solid outline, `4px` moti, `rgb(20, 48, 130)` me, `4px` door. Mouse ke click se ye nahi banti.

Dono ring saath dikh sakte hain. Koi photo ya tile 1 pixel bhi khisakti ya chhoti nahi hoti. "Hang two more" tiles jodta hai; rules wahan bhi chalein.

Example: shuru me sirf "The 100 m race" chuni hui hai.
