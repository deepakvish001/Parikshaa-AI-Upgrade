## Idea

Line tab aaram se padhi jaati hai jab usme lagbhag 45 se 75 characters hon. Yaani limit **aksharon ki hai, screen ki nahi**. CSS me iske liye ek unit hai: `1ch` element ke apne font aur size me 0 ki width hai. Akshar bade hote hain to `60ch` bhi saath badhta hai.

## Kadam-kadam

**1. Column ki limit lagao.** `max-width` kehta hai "isse chauda kabhi nahi". Limit se neeche block utni width bharta hai jitni milti hai, isliye phone ke liye alag rule nahi chahiye:

```css
.letter {
  max-width: 60ch;
  margin: 0 auto;
}
```

`auto` margins bachi hui jagah baant lete hain, isliye column beech me khada hota hai.

**2. Lamba text left me rehne do.** Text apne aap yahin se shuru hota hai, isliye paragraphs ke liye kuch nahi likhna. Aankh hamesha usi jagah wapas aati hai, aur agli line jaldi mil jaati hai.

**3. Sirf do chhoti lines ko hilao.** Date aur title column jitne chaude blocks hain, aur `text-align` unke andar ke shabdon ko hilata hai:

```css
.date { text-align: right; }
.letter h1 { text-align: center; }
```

## Kaunsa font size gina jaata hai

`ch` us element par naapa jaata hai jis par rule likha hai. `.letter` par wo 18px ka text hai, ya button dabane ke baad 26px ka. Wahi `60ch` `h1` par kaafi chauda hota, kyunki uske akshar bade hain. Parent par ek limit saare hisson ko unhi do kinaron par rakhti hai.

Asli line me aksar 60 se kuch zyada characters aate hain, kyunki kai akshar 0 se patle hote hain. Ye theek hai: ye aankh ke liye andaaza hai, ginti nahi.

## Aam galtiyan

- **Pixels me width.** `600px` pehle sahi lagta hai. **Bigger text** ke baad column wahi rehta hai, aur ek line me pehle se saaf kam characters aate hain.
- **`width: 60ch`.** Ye pakki width hai, isliye phone par chitthi screen ke kinare se bahar chali jaati hai.
- **Letter par `text-align: center`.** Ise har paragraph inherit karta hai, aur phir har line alag jagah se shuru hoti hai.
- **Column ko beech me laane ke liye `text-align`.** Ye box ke andar ke shabd hilata hai, box ko kabhi nahi.

## Poora solution

[[code-tabs]]
