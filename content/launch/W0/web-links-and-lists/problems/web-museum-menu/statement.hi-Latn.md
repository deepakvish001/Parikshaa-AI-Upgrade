Old Radio Museum ke do pages hain, aur dono par upar wahi teen links hain. Abhi wo bikhre hue shabd hain, aur kisi ko nahi dikhta ki kaunsa page khula hai. Unhe asli menu banao.

- `<nav>` browser ko batata hai: ye links is site me ghoomne ka raasta hain.
- Menu links ki list hai, isliye uske andar ek `<ul>` aata hai, aur har `<a>` ke liye ek `<li>`.
- `<a>` par `aria-current="page"` kehta hai: tum isi page par ho. Screen reader (page ko bol kar padhne wala program) bhi ye bolta hai.

Ek hostel ka menu, jaisa wo apne page `mess.html` par dikhta hai:

```html
<nav>
  <ul>
    <li><a href="rooms.html">Rooms</a></li>
    <li><a href="mess.html" aria-current="page">Mess</a></li>
  </ul>
</nav>
```

**Ye dono files me karo, `index.html` aur `radios.html`:**

- Teenon links ko **ek** `<nav>` me rakho, ek `<ul>` aur teen `<li>` ke saath: `Today`, `Old radios`, `Timings`, isi order me. Shabd aur `href` waise hi rahenge.
- Har page par **ek** link ko `aria-current="page"` do: `index.html` me `Today` ko, `radios.html` me `Old radios` ko.

`Timings` pehle page ki ek jagah hai, alag page nahi, isliye use ye nishaan kabhi nahi milta. Teenon links ek page par ek hi baar hain. Styles attribute ko dhoondhte hain, isliye class ki zaroorat nahi.

Example: `Old radios` kholo. Laal sui ab `Old radios` ke neeche hai, `Today` ke neeche nahi.
