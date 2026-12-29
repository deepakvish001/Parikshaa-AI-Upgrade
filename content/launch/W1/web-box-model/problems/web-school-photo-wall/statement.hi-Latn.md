**`style.css` me har `.photo` ko `aspect-ratio: 4 / 3` se shape do, aur do rings `outline` se banao.** `.tile` dabane se chuni jaati hai: `page.js` uska `aria-pressed` `"true"` karta hai, agli baar `"false"`.

- `aspect-ratio: 16 / 9` box ko shape deta hai, 16 chauda, 9 ooncha, jab width ho par apni `height` na ho.
- `outline` `border` jaisa likha jaata hai, par jagah nahi leta. `outline-offset` box se uski doori.
- `:focus-visible` wo element hai jis tak keyboard pahuncha.

1. **Shape.** Har `.photo` har screen par 4 chaudi aur 3 oonchi.
2. **Chuni hui.** Tile chuni ho to uske `.photo` par solid outline, `4px`, `rgb(200, 30, 90)`, photo se sati hui.
3. **Keyboard.** Keyboard wali `.tile` par solid outline, `4px`, `rgb(20, 48, 130)`, `4px` door. Mouse click se nahi banti.

Dono rings saath dikh sakti hain. Koi photo ya tile 1 pixel bhi na khiske, na chhoti ho. "Hang two more" tiles jodta hai; rules wahan bhi.

Example: shuru me sirf "The 100 m race" chuni hai.
