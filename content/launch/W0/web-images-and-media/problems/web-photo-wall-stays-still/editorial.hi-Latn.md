## Idea

Page ka text pehle aata hai, pictures baad me. Picture aane tak browser utna hi jaanta hai jitna HTML me likha hai. Kuch na likha ho to wo jagah nahi rakhta, aur picture aate hi neeche ka sab kuch khisak jaata hai. **Browser ko aakaar pehle bata do, phir kisi ko khisakna nahi padta.**

## Kadam-kadam

**1. Do number likho.** Ye picture ki file ka apna size hai:

```html
<img id="choir" src="choir.svg" alt="…" width="600" height="800">
```

**2. Dekho CSS inka kya karta hai.** Phone par photo 600 px chaudi nahi hoti. `style.css` me hai:

```css
img { max-width: 100%; height: auto; }
```

Width utni ho jaati hai jitni jagah hai. `height: auto` ke liye browser aakaar tumhare numbers se leta hai: 600 par 800. 300 px chaudi jagah me wo 400 px oonchai rakhta hai, wo bhi file aane se pehle.

**3. Neeche ki photos ko rukne do.** `loading="lazy"` browser se kehta hai ki photo tab mangao jab padhne wala uske paas pahunche. Jo parent sirf pehli lines padhta hai, uska data baaki photos par kharch nahi hota.

**4. Pehli photo ko mat chhedo.** Wo pehli screen par hai. `lazy` lagane par browser use mangane se pehle layout ka intezaar karega, aur sabse badi photo der se aayegi.

## Aam galtiyan

- **Width aur height ulte.** Lambi choir ko chaudi jagah milti hai, aur text phir bhi uchhalta hai.
- **Sabka ek hi size.** Har photo ka apna aakaar hai. Asli baat dono numbers ka aapas ka rishta hai.
- **`width="600px"`.** Attribute me sirf number aata hai. Unit CSS ki cheez hai.
- **`style` me pakka size.** Wo `height: auto` se jeet jaata hai, aur phone par photo pichak jaati hai.
- **Bina size ke `lazy`.** Tab text scroll karte waqt uchhalta hai, jo aur bura hai.

## Poora solution

[[code-tabs]]
