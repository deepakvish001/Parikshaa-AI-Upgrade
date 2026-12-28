## Idea

List seedhi hai, par page par do level hain: hostels, aur har hostel me students. Isliye pehle data ka shape badlo, phir use dikhao. Data ke do level ka matlab hai ek `map` ke andar doosra `map`.

## Ek ek kadam

**1. Hostels nikaalo, har ek sirf ek baar.** `Set` jo dekh chuka hai use chhod deta hai, aur cheezein jis order me aayi wahi order rakhta hai:

```jsx
const hostels = [...new Set(students.map((student) => student.hostel))];
```

Rishikesh ke liye isse Alaknanda, Bhagirathi, Mandakini milte hain.

**2. Ek hostel ke students chuno.** Ye bahar wale `map` ke andar karo:

```jsx
const group = students.filter((student) => student.hostel === hostel);
```

`filter` nayi array banata hai aur order rakhta hai. Ginti bas `group.length` hai, isliye heading aur list hamesha milte hain.

**3. Dono level dikhao.** Har level ki apni key hai: `section` par hostel ka naam, `li` par student ki `id`. Wahan naam se kaam nahi chalega, kyunki Heena naam ke do students Hampi jaate hain.

Ek loop jo students ko hostel ke hisaab se `Map` me daale, wo bhi utna hi sahi hai. Wo list par ek hi baar chalta hai. Hazaaron students ho to isse fark padta hai, school bus me nahi.

## Aam galtiyan

- **Hostel badalte hi nayi heading.** Ye sirf sorted list par chalta hai. Yahan Alaknanda do baar aa jaata.
- **Hostels ko naam se sort karna.** Rishikesh kismat se sahi dikhta hai. Hampi me Virupaksha ko pehle aana hai.
- **Groups component ke bahar rakhna.** Wo kabhi khaali nahi hote, isliye Hampi me Rishikesh ke hostels bhi dikhte hain.
- **`1 students`.** Shabd likhne se pehle ginti dekho.

## Poora solution

[[code-tabs]]
