## Idea

Kya type kiya hai aur wo kaisa dikhta hai, ye do alag baatein hain. HTML me `Satara` hi rehta hai, jo search, screen readers aur doosre pages ke kaam aata hai. **Capitals aur chaudi jagah sirf is board ki cheez hain**, isliye wo iske CSS me likhe jaate hain.

## Kadam-kadam

**1. Ek font nahi, fonts ki list.** Tumhe nahi pata ki kis computer me kaunse fonts hain. Isliye pehle apni pasand likho, phir uska achha badal, aur aakhir me wo family jo hamesha hoti hai:

```css
.stand,
.place {
  font-family: "Highway Gothic", "Arial Narrow", Arial, sans-serif;
}
```

Browser left se padhta hai aur jo font pehle mile use leta hai, har letter ke liye. Jis naam me space hai wo quotes me jaata hai. `sans-serif` kisi font ka naam nahi, CSS ka apna shabd hai, isliye wo bina quotes ke likha jaata hai.

**2. Capitals style se.** `text-transform: uppercase` sirf dikhne wali shakal badalta hai:

```css
.place {
  letter-spacing: 3px;
  text-transform: uppercase;
}
```

Capitals sab barabar oonche hote hain aur ek thos block bana dete hain. Unke beech thodi jagah se naam sadak ke paar se bhi padha jaata hai.

**3. Child jise ye sab nahi chahiye.** `.via`, `.place` ke andar hai. Font, case aur spacing, teenon us tak pahunchte hain. Font chahiye. Baaki do ko band karna hai, har ek ko uske apne shabd se:

```css
.via {
  letter-spacing: normal;
  text-transform: none;
}
```

Jagah har letter ke baad judti hai, aakhri ke baad bhi. Isiliye chaude letters wala centre title kuch pixels left me khada lagta hai.

## Aam galtiyan

- **Poori list ek hi quotes me.** Tab browser us lambe naam wala ek hi font dhoondhta hai, nahi milta, aur apna default le leta hai.
- **Sirf case wapas kiya.** `.via` lagbhag sahi dikhta hai, par uske chhote letters `.place` ke 3px se ab bhi khinche hue hain. Child ko aam dikhana ho to wo sab dekho jo use upar se milta hai.
- **Sab kuch `.board` par.** Lines bachti hain, par samay aur pass wali line bhi badal jaati hai. Style unhi hisson ko do jinhe chahiye.
- **HTML me hi capitals type karna.** Ab baaki har page bhi chillata hai, aur kuch screen readers aise shabdon ko ek-ek letter karke padhte hain.

## Poora solution

[[code-tabs]]
