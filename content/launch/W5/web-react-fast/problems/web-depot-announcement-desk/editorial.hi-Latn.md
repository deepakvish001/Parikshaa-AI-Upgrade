## Idea

Jab koi state badalti hai, React us component ko draw karta hai jiske paas wo state hai, aur phir wo sab jo us component ne page par rakha hai. Words `Depot` ke paas the, isliye har letter par `Depot`, board aur uski 12 rows draw hoti thi. Board ko words se koi matlab nahi. To words ko aise component me rakho jisme board nahi hai.

## Kadam dar kadam

**1. Pucho ki kaunsi value kise chahiye.**

- `lateOnly`: checkbox, rows aur unke neeche ki line ko.
- `text` aur `last`: field, bache hue letters, preview aur last line ko.

Dono groups me kuch bhi common nahi hai. Kaatne ki jagah yahi hai.

**2. Har group ka ek component banao, uski state uske andar.**

```tsx
function Desk() {
  const [text, setText] = useState("");
  const [last, setLast] = useState("");
  …
}
```

`Board` ko isi tarah `lateOnly` milta hai, aur filter bhi uske saath jaata hai.

**3. Parent unhe bas saath-saath rakhta hai.**

```tsx
export default function Depot() {
  return <div className="depot"><Board /><Desk /></div>;
}
```

Ab ek letter `Desk` ko badalta hai. React `Desk` ko aur uske andar ki cheezon ko draw karta hai. `Depot` aur `Board` ko koi nahi chhuta, aur React ko unhe chhodne ke liye kehna bhi nahi pada.

## Ek aur sahi tareeka

Saari state `Depot` me rakhkar board ko lapet sakte ho: `const QuietBoard = memo(BusBoard)`. Tab React use chhod deta hai jab tak uske props wahi hain. Par `filter` har baar naya array banata hai, aur naya array alag prop hai, chahe usme wahi buses hon. Isliye list ko bhi yaad rakhna padta hai: `useMemo(() => buses.filter(…), [lateOnly])`. Ye chalta hai, par do aur cheezein sambhalni padti hain. State ko khiskana aasaan hai, isliye pehle wahi try karo.

## Aam galtiyan

- **Har baar nayi list ke saath `memo`.** Filter off ho aur tum seedha `buses` do, tab tak sab theek lagta hai. Filter on karo, aur har letter late rows ko draw karta hai.
- **Board jo kabhi nahi badalta.** `useMemo(() => <BusBoard … />, [])` likhte waqt kuch draw nahi karta, aur filter lagane par bhi nahi.
- **`last` ko upar chhod dena.** Likhna shaant hai, par Read out parent ki state badalta hai aur saari rows draw hoti hain.
- **Preview ko sirf field chhodne par badalna.** Draw kam hote hain, par page pehle se kam kaam karta hai. Chhote hisse ko har letter par draw karna theek hai.

## Poora solution

[[code-tabs]]
