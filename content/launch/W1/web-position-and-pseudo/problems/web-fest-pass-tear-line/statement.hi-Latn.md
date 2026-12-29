**`style.css` me stub wala pass banao.** HTML pakka hai: `.ticket` me `.ticket-main` aur `.stub`.

**520 px se upar**

- `.stub` `.ticket-main` ke right me, dono ticket jitne oonche.
- `.stub` `160px` chauda, border milakar. Baaki `.ticket-main`.
- Tear line `.stub` ka left border: `2px dashed #b79ccd`.

**Notches** `.stub::before` aur `.stub::after`. Dono `24px` x `24px` circle, page colour `#f4eefa`, `.stub` se absolute, taaki centre tear line ke beech aur ticket ke kinare par ho:

- `::before` upar: `top: -12px`
- `::after` neeche: `bottom: -12px`
- dono: `left: -13px`

**520 px se kam**

- `.stub` `.ticket-main` ke neeche, dono ticket jitne chaude.
- Tear line ab `.stub` ka **top** border, usi style me. Left border nahi.
- Notches nayi line ke dono siron par: dono `top: -13px`, `::before` `left: -12px`, `::after` `right: -12px`.
