**`index.html` me quote, kitaab ka naam aur doosri bhashayein mark karo.** Abhi screen reader sab English awaaz me padhta hai.

- `<blockquote>` me kisi aur ke shabd. Kisne kaha, wo **bahar**, uske baad.
- `<cite>` me rachna (kitaab, film) ka naam, insaan ka kabhi nahi.
- `lang` har tag par chalta hai, sirf `<html>` par nahi. Codes: `hi` Hindi, `mr` Marathi, `en` English.
- `<span>` ka apna matlab nahi. Jab kuch shabdon ko attribute chahiye aur unka apna tag na ho, tab lo.

1. Slate ke dono `<p>` ko ek `<blockquote lang="hi">` me rakho.
2. Class `speaker` wali line uske baad hi rahe, aur `Stories of Our Well` par `<cite>` lagao.
3. Slate ki doosri line me `One pot, one turn.` par sahi `lang` wala `<span>` lagao.
4. Driver ke teen Marathi shabdon par (`added in Marathi:` ke baad), aur kuen ke Hindi naam par (`, the sweet well` se pehle ke do shabd) bhi yahi karo.

Tukde ke bahar wala full stop bahar hi rahe. Saare shabd wahi.

```html
<blockquote lang="fr"><p>Petit à petit.</p></blockquote>
<p>My teacher, in the play <cite>The Honest Thief</cite></p>
<p>We say <span lang="fr">merci</span> to him.</p>
```
