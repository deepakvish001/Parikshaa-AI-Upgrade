**`index.html` me teen lists ke numbers theek karo.** `<ol>` aam taur par 1 se upar ginta hai.

- `<ol>` par `start="8"`: pehla item number 8.
- `<ol>` par `reversed`, bina value: numbers **neeche** jaate hain. `start` ke bina teen items ki list 3, 2, 1.
- `<li>` par `value="20"`: ye item 20 hai, aur agle wahan se aage ginte hain.

```html
<ol start="8">
  <li>Shown as 8</li>
  <li>Shown as 9</li>
  <li value="20">Shown as 20</li>
  <li>Shown as 21</li>
</ol>
```

1. **`Five rounds`:** tea break list ko do hisson me kaatta hai. Doosre `<ol>` ko `start` do taaki wo 4 aur 5 se aage badhe.
2. **`Prizes, from the last to the first`:** teen items par 5, 4, 3 dikhe. Is `<ol>` ko `reversed` aur `start` do. Items ka order wahi.
3. **`Rank board`:** paanch typed lines ko ek `<ol>` banao jo 1, 2, 2, 4, 5 dikhaye. Do schools ke 85 points hain, dono number 2, aur 3 koi nahi. Jis `<li>` par browser galat ginega, us par `value` lagao.

Niyam:

- Naam se pehle koi number type nahi: `<li>Kaveri School <b>90</b></li>`. Points apne `<b>` me rahen.
- `value` sirf rank board me. Wahan ek extra, sahi wala chalega.
- Pehli list waisi hi.

Example: `Buzzer round` ke pehle ab 4 dikhta hai, par uske text me 4 nahi.
