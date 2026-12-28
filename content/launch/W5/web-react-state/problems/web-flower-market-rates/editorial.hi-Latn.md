## Idea

Har flower ka daam list me pehle se likha hai. State me bhi rate rakha to ek hi baat do jagah ho gayi, aur nayi khabar unme se ek ko hi milti hai. Isliye state me sirf wo rakho jo list ko pata nahi: kharidne wale ne kaunsa flower chuna. Uske liye `id` kaafi hai.

## Kadam dar kadam

**1. Id yaad rakho.**

```jsx
const [pickedId, setPickedId] = useState(null);
```

`null` matlab abhi kuch chuna nahi hai.

**2. Flower ko har baar list me dhoondho.**

```jsx
const picked = flowers.find((flower) => flower.id === pickedId);
```

Naye rates naye props bankar aate hain. Component phir chalta hai, ye line phir chalti hai, aur `picked` abhi ka flower hota hai.

**3. Us flower ke baare me socho jo hai hi nahi.** Koi flower na mile to `find` `undefined` deta hai. Aisa pehli baar chunne se pehle hota hai, aur tab bhi jab flower khatam ho jaaye. Ek hi sawaal dono ko sambhaal leta hai:

```jsx
{picked ? `${picked.name}: ₹${picked.rate} a kilo` : "Pick a flower"}
```

Id state me hi rehti hai. Isliye flower wapas aaye to panel use phir dikhata hai, bina kisi aur code ke.

## Aam galtiyan

- **Poora flower state me.** `setPicked(flower)` chhota lagta hai, par wo us pal ka object rakh leta hai. Next rates ke baad bhi panel par ₹120 hi hai.
- **Id ki jagah list me uski jagah.** 2 pm par Lotus sabse pehle aa jaata hai, aur baaki har jagah par ab koi aur flower hai.
- **Flower hai ya nahi, ye `pickedId` se poochhna.** Flower chala jaaye tab bhi id wahin hai. Phir `picked.name` page ko tod deta hai.
- **Objects ko compare karna.** Nayi list me naye objects hain. `flower === chosen` phir kabhi true nahi hota, isliye koi button pressed nahi rehta.

## Poora solution

[[code-tabs]]
