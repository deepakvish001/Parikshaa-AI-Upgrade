Arogya Chemist ka ek hi sign hai. Din me wo khidki ke aage latakta hai aur raat me shutter ke aage. Shutter upar neeche hota hai, par sign har waqt `Open now` kehta hai. **`shutter-sign.jsx` me component `ShutterSign` ko aise badlo ki sign sach bole.** Dukaan, `chemist-shop.jsx`, di hui hai: uske chaar buttons ek samay chunte hain, aur use padhna zaroori nahi hai.

Sign ko teen props milte hain: `open` `true` ya `false` hota hai, `opensAt` aur `closesAt` texts hain, jaise `8 am`. Box `sign` waisa hi rakho. Uske andar `now` aur `next` classes wale elements ek-ek text dikhate hain:

| | dukaan khuli | dukaan band |
|---|---|---|
| `now` | `Open now` | `Closed` |
| `next` | `Until 10 pm` | `Opens at 8 am` |

Table ke samay Monday ke hain. Sunday ke alag hain, isliye unhe props se lo.

JSX ke braces ke andar `if` nahi aa sakta. Wahan `condition ? a : b` aa sakta hai. Ise do jawab wale sawaal ki tarah padho: condition true ho to `a` milta hai, warna `b`. Jaise `{raining ? "Take an umbrella" : "Walk"}` do me se ek text dikhata hai.

**Example.** `<ShutterSign open={false} opensAt="8 am" closesAt="10 pm" />` `Closed` dikhata hai aur uske neeche `Opens at 8 am`.
