## Idea

Aise card me teen awaazein hoti hain. Teacher student se baat karta hai, student keys dabata hai, aur kuch text computer ke liye hota hai. Kagaz par hum unhe dabbon aur alag akshar se pehchante hain. HTML me hum unhe naam dete hain, aur dabbe style banata hai.

## Kadam-kadam

**1. Ek key, ek tag.** `Ctrl` aur `S` do ungliyon ke neeche do keys hain, isliye do tag:

```html
<p>Press <kbd>Ctrl</kbd> + <kbd>S</kbd></p>
```

`+` yahan dabane wali key nahi hai. Uska matlab bas "ek saath" hai, isliye wo bahar rehta hai.

**2. Computer ke shabd.** File ka naam, command aur program ka shabd `<code>` me jaate hain. Unke baad ka full stop bahar rakho, warna student use bhi type kar dega.

**3. Lines ka block.** File me paanchon lines shuru se sahi thi. `<p>` ne unhe daba kar ek kar diya. `<pre>` (preformatted ka chhota roop) unhe waisa hi dikhata hai jaisa type kiya gaya. Python me line ke shuru ke chaar spaces program ka hissa hain, wo gaye to program toot jaata hai.

## Aam galtiyan

- **Har line ke baad `<br>`.** Lines laut aati hain, par shuru ke spaces nahi.
- **`<pre>` ke andar `<br>`.** Ab har line do baar khatam hoti hai, aur khaali lines aa jaati hain.
- **Sundar dikhne ke liye lines ko andar khiskana.** `<pre>` aapki HTML file ke spaces bhi dikhata hai. Lines ko file ke left kinaare se shuru karo.
- **Program me `<` jaisa nishaan.** `<pre>` tags ko band nahi karta. Pehle ki tarah `&lt;` likho.

## Ye bhi jaano

Lambe program aksar `<pre><code>` me likhe jaate hain: `<pre>` lines ko rakhta hai, `<code>` batata hai ki ye code hai. Kuch kitaabein type kiye jaane wale poore command par bhi `<kbd>` lagati hain. Ek tareeka chuno aur apne sab cards par wahi rakho.

## Poora solution

[[code-tabs]]
