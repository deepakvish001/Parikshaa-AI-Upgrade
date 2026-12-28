Tarang fest ek pass chhaapta hai jiska stub guard phaad leta hai. Web wala pass bhi waisa hi dikhna chahiye: do hisse, ek dashed line, aur line ke dono siron par ek gol notch. **`style.css` me CSS likho.** HTML pakka hai: `.ticket` me `.ticket-main` aur `.stub` hain.

**520 px aur usse zyada par**

- `.stub` `.ticket-main` ke right me khada hai. Dono ticket jitne oonche hain.
- `.stub` `160px` chauda hai, border milakar. Baaki jagah `.ticket-main` leta hai.
- Tear line `.stub` ka left border hai: `2px dashed #b79ccd`.

**Notches** hain `.stub::before` aur `.stub::after`. Dono gol hain, `24px` chaude aur `24px` oonche, page ke rang `#f4eefa` me. Dono absolute se rakhe hain, `.stub` se naap kar, taaki unka centre tear line ke beech par aur ticket ke kinare par aaye:

- `::before` upar wale sire par: `top: -12px`
- `::after` neeche wale sire par: `bottom: -12px`
- dono: `left: -13px`

**520 px se kam par**

- `.stub` `.ticket-main` ke neeche hai, aur dono ticket jitne chaude hain.
- Tear line ab `.stub` ka **top** border hai, usi style me. Left border ab nahi hai.
- Notches nayi line ke do siron par chale jaate hain: dono par `top: -13px`, `::before` par `left: -12px`, aur `::after` par `right: -12px`.
