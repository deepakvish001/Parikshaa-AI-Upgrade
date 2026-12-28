## Idea

React component ki state tab tak rakhta hai jab tak use usi jagah wahi component dikhta hai. Desk ek hi `VisitNote` banata hai, hamesha usi jagah, isliye React ke liye wo ek hi note hai, kisan chahe koi ho. `key` ise badal deti hai. Jab key nayi ho, React purane component ko phenk deta hai aur naya shuru karta hai, khaali state ke saath.

## Kadam dar kadam

**1. Yaad rakho kaunsa kisan, poora kisan nahi.**

```jsx
const [openId, setOpenId] = useState(farmers[0].id);
const farmer = farmers.find((one) => one.id === openId);
```

Nayi readings naye objects me aati hain. Id wahi rehti hai, isliye har render list me sabse naya object dhoondh leta hai.

**2. Batao ki note kiska hai.**

```jsx
<VisitNote key={farmer.id} farmer={farmer} />
```

Doosre kisan ki id doosri hai, isliye note phir se shuru hota hai. Nayi readings me id wahi hai, isliye likha hua rehta hai. Key sirf lists ke liye nahi hai: wo akele component par bhi kaam karti hai.

Wapas jaana bhi nayi shuruaat hai. Pehla note phenk diya gaya tha, aur React ne use kahin sambhaal kar nahi rakha.

## Aam galtiyan

- **Naam ko key banana.** Do kisanon ka naam Ramesh Patil hai. Unke beech key nahi badalti, isliye note saath chala jaata hai.
- **Key ke andar reading.** Tab har nayi reading nayi key hai, aur aadha likha vaakya kho jaata hai.
- **Dabane ki ginti ko key banana.** Jo kisan pehle se khula hai use dabane par note khaali ho jaata hai.
- **State me poora kisan.** Wo object dabane ke pal ki copy hai. List ko nayi readings milti hain, copy ko nahi.

## Poora solution

[[code-tabs]]
