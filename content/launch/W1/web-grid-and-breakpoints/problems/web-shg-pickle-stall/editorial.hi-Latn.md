## Idea

Media query me tum poochte ho: **screen** kitni chaudi hai, aur mujhe kitne columns chahiye? Yahan ulta karte hain. Tum batate ho ki card kitna patla ho sakta hai, aur browser ginta hai ki **list** me kitne aayenge. CSS ki ek line ye kar deti hai, aur usme teen chhote shabd ek-ek problem hal karte hain.

## Kadam-kadam

**1. Do limits wala column.** Kam se kam 200 px, zyada se zyada khaali jagah ka ek hissa:

```css
.jars {
  grid-template-columns: repeat(3, minmax(200px, 1fr));
}
```

Isme abhi bhi pakka 3 likha hai.

**2. Ginti browser ko do.** Number ki jagah `repeat()` ek shabd bhi leta hai:

```css
.jars {
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
}
```

Browser 200 px ke utne columns rakhta hai jitne gaps ke saath aa jaayein. 632 px ki list me 3 × 200 + 2 × 16 = 632 ki jagah hai, yaani teen. Ek pixel kam, aur do hi rahenge. Phir jo bacha use `1fr` baant deta hai, aur row bhar jaati hai.

**3. Chaudi list me do jars.** `auto-fit` ka ek bhai hai, `auto-fill`. Dono columns ki ginti same nikaalte hain. Fark tabhi dikhta hai jab cards columns se kam hon. 1080 px ki list me 5 columns hain. `auto-fill` me do naye jars ko do columns milte hain, aur teen khaali pade rehte hain. `auto-fit` khaali columns band kar deta hai, aur dono jars poori row baant lete hain, har ek 532 px. Lambi list `#all` me koi fark nahi dikhta, kyunki har column me ek card hai.

**4. Card se bhi patli list.** 240 px ki screen par list 192 px ki hai. Sabse chhota column ab bhi 200 px hai, isliye card bahar nikal jaata hai. Iska jawab aisa minimum hai jo jhuk sake:

```css
.jars {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr));
  gap: 16px;
}
```

`min(100%, 200px)` dono me se chhota wala hai: aam list me 200 px, bahut patli list me poori width. Koi media query ye itna achha nahi jaan sakti, kyunki list badi screen par bhi kisi patle side box me ho sakti hai.

## Aam galtiyan

- **`auto-fit` ki jagah `auto-fill`.** Lambi list ekdam sahi dikhti hai. Chhoti list me right me khaali jagah rehti hai.
- **Wrap wala flex aur `flex: 1 1 200px`.** Har row apni jagah akele baant leti hai, isliye aakhri row ka akela jar list jitna chauda ho jaata hai.
- **`min()` nahi lagaya.** 200 px ki list tak sab theek hai. Usse neeche page sideways scroll karta hai.
- **Columns ki har ginti ke liye ek `@media`.** Is page ko aise chaar chahiye, aur list kahin aur rakhi ya 200 px badla to sab galat ho jaate hain.

## Poora solution

[[code-tabs]]
