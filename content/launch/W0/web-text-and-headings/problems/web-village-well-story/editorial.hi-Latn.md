## Idea

Is page par do sawaal chalte hain: **ye shabd kiske hain**, aur **kis bhasha me hain**? Pehle ka jawab `<blockquote>` deta hai, doosre ka `lang`. Slate ko dono chahiye.

## Kadam-kadam

**1. Quote.** Andar sirf wo jaata hai jo Rukmini Kaki ne likha. Unke baare me line hamari hai, isliye wo baad me aati hai. `<cite>` me booklet ka naam hai, kyunki padhne wale ko ye shabd wahin milenge.

**2. Bhasha andar tak jaati hai.** Kisi tag ka `lang` uske andar ki har cheez par chalta hai. `<blockquote>` par ek `lang="hi"` dono paragraphs ke liye kaafi hai. Baaki sab `<html lang="en">` se chalta hai.

**3. Wapas mudna.** Hindi quote ke andar chaar English shabd hain. Ab wo Hindi maane jaate, isliye unhe apna code milta hai (dots ki jagah Hindi shabd hain):

```html
<p>... <span lang="en">One pot, one turn.</span></p>
```

Jo `lang` sabse paas hai, wahi jeetta hai.

**4. Akshar wahi, bhasha alag.** Hindi aur Marathi ki lipi ek hai. Sirf akshar dekh kar program ko pakka nahi pata chalta, isliye driver ke shabdon par `mr` hai. Tab screen reader apni awaaz badal sakta hai, agar wo awaaz installed ho. Browser behtar font chun sakta hai.

## Aam galtiyan

- **Text ko right khiskane ke liye `<blockquote>`.** Wo dikhawa hai, uske liye CSS hai.
- **`<html>` par `lang="hi"`.** Tab English kahani Hindi maani jaati hai.
- **English akshar me likhi Hindi ka `lang`.** "meetha kuan" ka code `hi-Latn` hai, `hi` nahi.

## Likhne ke do aur tareeke

Sentence ke andar chhote quote par `<q>` lagta hai, aur quote marks browser khud lagata hai:

```html
<p>She said, <q>One turn each</q>, and we stood in line.</p>
```

Quote aur bolne wale ko ek `<figure>` me bhi saath rakh sakte ho, bolne wala `<figcaption>` me.

## Poora solution

[[code-tabs]]
