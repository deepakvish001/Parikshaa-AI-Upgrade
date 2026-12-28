Ye page English me kahani sunata hai, par ek slate, ek driver aur ek naam doosri bhasha me hain. Abhi screen reader (wo page ko bol kar padhta hai) sab kuch English awaaz me padhta hai.

- `<blockquote>` me kisi aur ke shabd rehte hain. Kisne kaha, wo **bahar** aata hai, uske baad.
- `<cite>` me kisi rachna (kitaab, film) ka naam rehta hai, insaan ka kabhi nahi.
- `lang` har tag par chalta hai, sirf `<html>` par nahi. Codes: `hi` Hindi, `mr` Marathi, `en` English.
- `<span>` ka apna koi matlab nahi. Jab kuch shabdon ko attribute chahiye aur unka apna tag na ho, tab ise lo.

**`index.html` me:**

1. Slate ke dono `<p>` ko ek `<blockquote lang="hi">` me rakho.
2. Class `speaker` wali line uske baad hi rahe, aur `Stories of Our Well` par `<cite>` lagao.
3. Slate ki doosri line me `One pot, one turn.` par sahi `lang` wala `<span>` lagao
4. Driver ke teen Marathi shabdon par (`added in Marathi:` ke baad), aur kuen ke Hindi naam par (`, the sweet well` se pehle ke do shabd) bhi yahi karo.

Jo full stop aapke tukde ke bahar hai wo bahar hi rahe. Saare shabd waise hi rehte hain.

Example, with French (`fr`):

```html
<blockquote lang="fr"><p>Petit à petit.</p></blockquote>
<p>My teacher, in the play <cite>The Honest Thief</cite></p>
<p>We say <span lang="fr">merci</span> to him.</p>
```
