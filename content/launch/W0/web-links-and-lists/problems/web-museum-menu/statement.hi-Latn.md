**Dono files `index.html` aur `radios.html` me teen bikhre links ko menu banao aur khula page mark karo.**

- `<nav>` batata hai: ye links is site me ghoomne ka raasta hain.
- Menu links ki list hai, isliye andar ek `<ul>` aata hai, har `<a>` ke liye ek `<li>`.
- `<a>` par `aria-current="page"` kehta hai: tum isi page par ho. Screen reader (page bolkar padhne wala program) bhi ye bolta hai.

Jaise, page `mess.html` par:

```html
<nav>
  <ul>
    <li><a href="rooms.html">Rooms</a></li>
    <li><a href="mess.html" aria-current="page">Mess</a></li>
  </ul>
</nav>
```

Dono files me:

- Teeno links ko **ek** `<nav>` me rakho, ek `<ul>` aur teen `<li>` ke saath: `Today`, `Old radios`, `Timings`, isi order me. Shabd aur `href` wahi.
- Har page par **ek** link ko `aria-current="page"` do: `index.html` me `Today` ko, `radios.html` me `Old radios` ko.

`Timings` pehle page ki ek jagah hai, alag page nahi, isliye use ye nishaan kabhi nahi. Har link page par ek hi baar. Class nahi chahiye: styles attribute dhoondhte hain.

Example: `Old radios` kholo. Laal sui ab `Old radios` ke neeche hai, `Today` ke neeche nahi.
