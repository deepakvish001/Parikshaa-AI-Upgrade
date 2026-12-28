## Idea

"Kaun present hai" ek hi baat hai, aur chaar jagah uski zaroorat hai: ticks, rows ke shabd, line aur buttons. Uska ek hi maalik banao, wo component jo in sabke upar hai. Rows ko bataya jaata hai ki kya dikhana hai, aur baaki sab nikaal liya jaata hai.

## Kadam dar kadam

**1. Sheet yaad rakhti hai ki kaun aaya hai.** Ids ki ek list kaafi hai:

```jsx
const [present, setPresent] = useState([]);
```

Tab Clear bas `setPresent([])` hai, aur Mark all present saare volunteers ki ids set karta hai. Pehle kya tha, isse fark nahi padta.

**2. Row ko uski value di jaati hai.**

```jsx
<VolunteerRow key={volunteer.id} volunteer={volunteer}
  here={present.includes(volunteer.id)} onToggle={() => toggle(volunteer.id)} />
```

Ab row me koi state nahi. Uska checkbox `here` dikhata hai aur `onToggle` bulata hai. Isliye row se door ka button bhi use badal sakta hai.

**3. Gino, ginti ko rakho mat.** `present.length` har draw par sahi hai, kyunki wo seedha ticks se padha jaata hai.

## Aam galtiyan

- **Row me `useState(here)`.** Pehli value copy ho jaati hai, baad wali chhoot jaati hain. Line kehti hai sab present hain aur rows khaali rehti hain.
- **Number ko doosri state banana.** Ab do maalikon ko ek baat kehni hai. Do par tick lagao, Mark all present dabao, aur 2 + 8 se 10 ban jaata hai.
- **Loop me `setPresent([...present, id])`.** Har baar `present` wahi purani list hai, isliye aakhri call jeet-ti hai aur ek hi row par tick lagta hai.
- **Har row ko ulta kar dena.** Jo pehle se present the wo absent ho jaate hain.

## Poora solution

[[code-tabs]]
