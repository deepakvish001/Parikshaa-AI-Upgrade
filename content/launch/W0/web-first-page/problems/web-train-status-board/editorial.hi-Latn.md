## Idea

Tag batata hai ki text **kya** hai. Paanchon rows paragraph hain, isliye akela tag nahi bata sakta ki unme se ek late hai. Attribute wahi ek baat ek element me jod deta hai, aur board ke shabd wahi rehte hain.

## Kadam-kadam

**1. Roop.** Naam, barabar ka nishaan, quotes me value. Quotes batate hain ki value kahan shuru aur kahan khatam hoti hai. Ye opening tag me jaata hai, tag ke naam aur ek space ke baad:

```html
<p class="cancelled">07:05 Tulsi Intercity to Indore</p>
```

**2. Group.** `class` ek naam hai jo aap ya aapka saathi chunta hai. Yahan `style.css` me `on-time`, `late` aur `cancelled` ke rules hain. Do trains ki value ek ho sakti hai; group hota hi isliye hai. Row ke ant ka shabd bhi styles se aata hai, taaki jo rangon me fark nahi kar paata wo bhi samajh jaaye.

**3. Do attributes.** Wo ek hi tag me ek ke baad ek aate hain, beech me space ke saath. Unke order se fark nahi padta. Har ek ke apne quotes hote hain.

Browser aam taur par `title` tabhi dikhata hai jab mouse element par ruke. Phone par mouse nahi hota, isliye zaroori baat sirf wahan kabhi mat likho. Ye board use sabko dikhata hai.

## Aam galtiyan

- **`on-time` ki jagah `on time`.** `class` me space do naamon ko alag karta hai. Browser ko ab `on` aur `time` do groups dikhte hain, aur kisi ka style nahi hai. Wo koi error bhi nahi deta.
- **Quote band nahi kiya.** Value agle quote tak chalti jaati hai aur uske baad wale attribute ko kha jaati hai.
- **Attribute `</p>` me.** Closing tag sirf band karta hai. Usme aur jo bhi ho, phenk diya jaata hai.
- **Alag spelling.** Yahan `Late` aur `late` do alag naam hain.

## Poora solution

[[code-tabs]]
