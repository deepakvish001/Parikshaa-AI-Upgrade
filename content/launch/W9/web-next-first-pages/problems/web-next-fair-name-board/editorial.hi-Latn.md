## Idea

Layout ke bina naam, menu aur footer har page me copy karne padte. Bees pages hon to ek naya link matlab bees jagah badlaav.

Root layout ek baar likha jaata hai aur saare pages ke chaaron taraf rehta hai. Ye ek aam component hai. Next.js ise bulata hai aur page ko `children` ki tarah deta hai, waise hi jaise React do tags ke beech ki cheez deta hai.

`<html>` aur `<body>` ki jagah bhi yahi hai. Next.js project me `index.html` nahi hoti: uska kaam yahi file karti hai.

## Kadam dar kadam

**1. CSS.** Ek baar import karo, sabse upar:

```tsx
import "./globals.css";
```

File se kuch liya nahi ja raha, isliye path se pehle koi naam nahi hai. Ab ye rules har page par lagte hain. Jo CSS ek hi component ki ho, uske liye behtar tareeka hai, jo isi chapter me aage aayega.

**2. Bhasha.** `<html lang="en">`. Screen reader isi se apni awaaz chunta hai, aur browser isi se tay karta hai ki translation poochni hai ya nahi.

**3. Body.** Header, page, footer, isi order me:

```tsx
<body>
  <header className="site-header">…</header>
  {children}
  <footer className="site-footer">Reshimbagh Ground, Nagpur 440009</footer>
</body>
```

Browser ke tab ka title `metadata` se aata hai, jo file me pehle se tha. Khud `<title>` wala `<head>` mat likho.

## Aam galtiyan

- **`lang` nahi hai.** Screen par ye dikhta nahi, isliye aasani se chhoot jaata hai. Phir English kisi aur bhasha ki awaaz me padhi jaati hai.
- **CSS file import nahi ki.** Class ke naam likhe hain, par kuch hota nahi. `.css` file tabhi kaam karti hai jab koi file use import kare.
- **Footer `{children}` se pehle.** Page theek wahin aata hai jahan `{children}` likha hai. Jo usse pehle hai wo page ke upar dikhta hai.
- **`<main>{children}</main>`.** Pages ka apna `<main>` hai, isliye ab do ho gaye, ek ke andar ek. Ek page par ek hi hona chahiye. Ek baar tay karo ki use layout laayega ya page, aur phir wahi karo.
- **`{children}` chhoot gaya.** Board dikhta hai, par har page khaali hai.

[[code-tabs]]
