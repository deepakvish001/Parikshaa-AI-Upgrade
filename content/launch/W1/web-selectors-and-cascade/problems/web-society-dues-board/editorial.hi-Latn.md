## Idea

Ab tak selector batata tha ki element kya **hai**. Ye madadgaar bata sakte hain ki wo kya **nahi** hai, uske **andar** kya hai, aur rule kitna **bhaari** ho. Kisi script ko class jodni ya hataani nahi padti.

## Kadam-kadam

**1. Khaali flats chhod kar sab.** `.flat:not(.vacant)` unhe chhoota hi nahi, isliye baad me koi look wapas nahi lagana padta.

**2. Paid.** `.flat:has(:checked)` ko aise padho: "wo flat jiske andar tick wala box hai". Style colon se pehle wale hisse ko milta hai, box ko nahi:

```css
.flat:has(:checked) {
  background-color: rgb(214, 238, 221);
}
```

`:not`, `:is` aur `:has` ka wazan unke bracket ke sabse bhaari selector jitna hota hai. Isliye ye rule aur safed wala rule barabar hain, dono me 2 classes, aur baad wala jeetta hai. Hara rule neeche likho.

**3. Teen jagah, ek rule.** `:is(.wing, .notice, .help) h2` comma se jude teen selectors ka chhota roop hai. Dono tareeke sahi hain.

**4. Links ka rule jo raasta de.** Wazan milao:

| Selector | Classes | Tags |
|---|---|---|
| `.board a` | 1 | 1 |
| `.pay` | 1 | 0 |
| `:where(.board) a` | 0 | 1 |

`.board a` `.pay` se jeet jaata hai, aur button par laal ke upar neele shabd aa jaate hain. `:where` wahi links chunta hai par ginti me zero hai, isliye `.pay` aur `.receipt` jeette hain. `base.css` ke saade `a` se ye phir bhi jeetta hai: wazan barabar hai, aur `style.css` baad me aata hai.

## Aam galtiyan

- **`:checked` ki jagah `[checked]`.** Ye HTML ko waisa padhta hai jaisa wo likha gaya tha, jabki sahi wala box ko waisa dekhta hai jaisa wo abhi hai. Pehle click ke baad dono alag ho jaate hain.
- **`.wing:has(:checked) .flat`.** Ek paid flat poore wing ko hara kar deta hai. Shart usi cheez par lagao jo badalti hai.
- **Safed ke liye `.flat { … }`.** Ye `base.css` ke baad aata hai, isliye khaali flats bhi safed ho jaate hain.

## Poora solution

[[code-tabs]]
