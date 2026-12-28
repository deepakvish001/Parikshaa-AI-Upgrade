## Idea

Type kiye notes me structure pehle se hai: headings ke liye capitals, columns ke liye spaces, list ke liye dash. Insaan use dekh leta hai, browser nahi. Page likhne ka matlab hai har block se poochhna "ye kya hai?" aur wo element chunna jo yahi kehta hai.

## Kadam-kadam

**1. Frame.** Usse shuru karo jo page par dikhta nahi: `<html>` par `lang="en"` aur ek `<title>`. Phir teen khaali landmarks ek ke baad ek: `<header>`, `<main>`, `<footer>`.

**2. Outline.** Text se pehle ek `<h1>` aur chaar `<h2>` likho. Agar sirf headings se baat samajh aa jaye, to baaki sab ki jagah tay hai.

**3. Programme.** Jo rows aur columns saath judte hain wo table hai. Pehli row columns ke naam batati hai, isliye uske cells `<th>` hain:

```html
<tr>
  <th scope="col">Time</th>
  <th scope="col">Item</th>
  <th scope="col">Who</th>
</tr>
```

**4. List aur sawaal.** Laane wali teen cheezein `<ul>` hain; bullets browser banata hai. Har sawaal apne `<details>` me ek `<summary>` hai, aur jawab uske neeche. `open` shabd na ho to wo band hai.

**5. Programs ke liye baatein.** Din `<time datetime="2027-01-16">` me jaata hai, aur text aam bhasha me rehta hai. Do links se parent ek press me call ya email kar sakta hai:

```html
<a href="tel:+912162000118">02162 000 118</a>
```

`href` wale number me country code hai aur spaces nahi.

## Aam galtiyan

- **`<main>` ke andar footer.** Tab wo main hisse ka ant hai, page ka footer nahi, aur screen reader use landmark ki list me nahi rakhta.
- **Header row ke liye `<td>`.** Bold karke wo waisi dikh sakti hai, par kisi cell ko apne column ka naam pata nahi hota.
- **Bina `datetime` ka `<time>`.** "Saturday, 16 January 2027, 4:30 pm" aisa roop nahi hai jo program padh sake.
- **`<br>` ke saath dash.** List jaisa dikhta hai, par "list, 3 items" koi nahi sunta.

## Poora solution

[[code-tabs]]
