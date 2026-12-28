## Idea

Teen elements doosre elements ko apne andar rakhte hain, aur log aksar andaze se ek chun lete hain. Iski jagah do sawaal poochho. Kya ye tukda page se alag, akela samajh aata hai? Tab wo `<article>` hai. Kya wo isi page ka hissa hai aur uska apna title hai? Tab wo `<section>` hai. Dono ka jawab nahi hai, to wo `<div>` hai.

## Kadam-kadam

**1. Groups.** "Water" ka board ke bina khaas matlab nahi, par wo title wala ek hissa hai. `<section>` screen reader ke liye region tabhi banta hai jab uska naam ho. Title page par pehle se hai, isliye usi ki taraf ishara karo:

```html
<section class="group" aria-labelledby="water">
  <h2 class="group-title" id="water">Water</h2>
```

**2. Notices.** Har ek ka apna subject, tareekh aur text hai. Gaon ka app use akela dikha sakta hai, isliye wo `<article>` hai.

**3. Box.** `pins` sirf columns banata hai aur kuch kehta nahi. Uske liye `<div>` sahi hai.

**4. Outline.** Sirf headings zor se padho: "Notice board, Water, No water on Tuesday morning, …". Ab Savitri ko pata hai ki kahan jaana hai. Labels saade paragraph ban jaate hain, aur class unka look bachati hai.

**5. Tareekh.** `<time>` din ko do roop me rakhta hai, ek logon ke liye aur ek programs ke liye:

```html
<p class="date"><time datetime="2027-02-04">4 February 2027</time></p>
```

## Aam galtiyan

- **Har box `<section>`.** Tab notice apne aap me poora tukda nahi rehta, aur look wale box ko aisa matlab milta hai jo uska hai hi nahi.
- **Bina naam ka section.** Page sahi dikhta hai, par screen reader use region ki list me nahi rakhta.
- **Din aur mahina ulti jagah.** `2027-04-02` asli tareekh hai, 2 April, isliye koi tool shikayat nahi karta. Order hamesha saal, mahina, din hai, aur mahine aur din ke do ank hote hain.

## Poora solution

[[code-tabs]]
