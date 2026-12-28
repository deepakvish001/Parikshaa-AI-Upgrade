Har `<ol>` 1 se shuru hota hai aur upar ginta hai. Is quiz page par ye galat hai. Teen attributes ise badalte hain:

- `<ol>` par `start="8"`: pehla item number 8 hai.
- `<ol>` par `reversed`, bina value ke: numbers **neeche** jaate hain. `start` ke bina teen items ki list 3, 2, 1 chalti hai.
- `<li>` par `value="20"`: ye item number 20 hai, aur agle wahan se aage ginte hain.

```html
<ol start="8">
  <li>Shown as 8</li>
  <li>Shown as 9</li>
  <li value="20">Shown as 20</li>
  <li>Shown as 21</li>
</ol>
```

**`index.html` me:**

1. **`Five rounds`:** tea break list ko do hisson me kaat deta hai. Doosre `<ol>` ko 4 aur 5 se aage badhna hai: use `start` do.
2. **`Prizes, from the last to the first`:** teen items par 5, 4, 3 dikhna chahiye. Is `<ol>` ko `reversed` aur `start` do. Items ka order wahi rahega.
3. **`Rank board`:** paanch type ki hui lines ko ek `<ol>` me badlo jo 1, 2, 2, 4, 5 dikhaye. Do schools ke 85 points hain, isliye dono number 2 hain, aur number 3 koi nahi. Jis `<li>` par browser galat ginega, us par `value` lagao.

Niyam:

- Naam se pehle koi number type nahi hoga: `<li>Kaveri School <b>90</b></li>`. Points apne `<b>` me hi rehte hain.
- `value` sirf rank board me lagao. Wahan ek extra bhi chalega agar uska number sahi hai.
- Rounds ki pehli list waisi hi rahegi.

Example: `Buzzer round` ke pehle ab 4 dikhta hai, par uske text me 4 nahi hai.
