## Idea

File me Enter dabane se page par kuch nahi hota. "Neeche jao" ke liye aapke paas do tag hain, aur dono alag baat kehte hain. `<br>` kehta hai: wahi cheez agli line par chalti rahegi. Naya `<p>` kehta hai: nayi baat shuru hui.

Ek achha test: kya aap ise comma ke saath ek line me likh sakte ho? "14 Tank Road, Ratlam 457001" ab bhi ek hi address hai. Isliye uski lines `<br>` se tootti hain.

## Kadam-kadam

**1. Address.** Ek paragraph, paanch lines, chaar break:

```html
<p class="address">
  The Principal<br>
  Sunrise High School<br>
  14 Tank Road<br>
  Ratlam 457001<br>
  Madhya Pradesh
</p>
```

`<br>` ka closing tag nahi hota, kyunki uske andar rakhne ko kuch hai hi nahi. Kahin wo `<br/>` bhi likha milega; matlab wahi hai.

**2. Message.** Wo kaun hai, kya badla, kya chahiye: teen baatein, isliye teen `<p>`. Jaise hi ye asli bante hain, style sheet un par kaam kar sakti hai. Ab har ek thoda andar se shuru hota hai, jaise kaagaz par. Do `<br>` ke saath use ek hi paragraph dikhta tha.

## Aam galtiyan

- **Jagah ke liye do `<br>`.** Dikhta do paragraph jaisa hai, par screen reader, yaani page ko bol kar padhne wala program, ek hi paata hai. Aur us jagah ka size style sheet se koi nahi badal sakta.
- **`</p>` aur `<p>` ke beech `<br>`.** Jagah pehle se hai. Zyada chahiye to style badlo.
- **Address ki har line ke liye `<p>`.** Paanch alag tukde, beech me khaali jagah, aur kuch nahi batata ki wo ek saath ke hain.
- **Aakhri line ke baad `<br>`.** Uske baad koi line hi nahi hai, isliye wo kuch nahi karta.

## Poora solution

[[code-tabs]]
