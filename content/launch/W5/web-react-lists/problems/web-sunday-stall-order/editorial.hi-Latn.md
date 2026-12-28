## Idea

Page ke teen hisson ko wahi numbers chahiye: fields, rows ka order aur daam wali line. Isliye numbers us component ke hain jo teeno ke upar hai, `Stall`. Har row apna number wahan se leti hai aur badalne par stall ko batati hai. Row khud kuch yaad nahi rakhti.

## Kadam dar kadam

**1. Ek hi state, parent me.**

```tsx
const [plates, setPlates] = useState<Record<string, number>>({});
```

Isme dish ki id se plates rakhi hain. Jo dish nahi hai uski zero, isliye khaali order bas `{}` hai, aur Clear the order ko itna hi set karna hai.

**2. Row ko value milti hai aur use badalne ka tareeka.**

```tsx
<DishRow key={dish.id} dish={dish} plates={platesOf(dish.id)}
  onPlates={(n) => setPlates({ ...plates, [dish.id]: n })} />
```

Row `plates` dikhati hai aur `onPlates` ko saaf number ke saath bulati hai. `replace(/\D/g, "")` wo sab hata deta hai jo digit nahi hai.

**3. Rows ka order nikaalo, rakho mat.** `menu` par do filter dono groups dete hain, har ek menu ke order me:

```tsx
{[...wanted, ...others].map((dish) => …)}
```

**4. Key batati hai ki row kaun hai.** Pehle digit ke baad row upar kood jaati hai. `key={dish.id}` ke saath React usi row ko khiskata hai, uske field aur focus ke saath. Jagah ko key banao to React samajhta hai ki row 3 ab bhi row 3 hai. Wo wahin rehti hai, bas naam doosri dish ka aa jaata hai, aur tumhara doosra digit us dish me chala jaata hai.

## Aam galtiyan

- **`key={i}`.** Ek digit tak theek, doosre par galat.
- **Row ke andar number ki copy.** Clear the order parent ki state badalta hai, par row ke `useState` ne sirf pehli value li thi, isliye field bhara rehta hai.
- **Sort ki hui list ko state me rakhna.** Jo dish wapas zero hoti hai wo sabse peeche nahi, menu me apni jagah par aani chahiye.
- **`Number("4a")`.** Ye `NaN` hai, jo na 0 se bada hai na 0. Dish kisi group me nahi rehti, aur uski row gayab ho jaati hai.

## Poora solution

[[code-tabs]]
