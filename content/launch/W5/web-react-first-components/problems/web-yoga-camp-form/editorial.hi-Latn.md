## Idea

JSX kisi string me rakha HTML nahi hai. Wo JavaScript file ka hi hissa hai, aur browser tak pahunchne se pehle JavaScript me badal jaata hai. Isiliye wo HTML se zyada sakht hai aur kuch naam alag hain.

## Kadam dar kadam

**1. Jo khula hai use band karo.** HTML me `<br>` aur `<input>` akele chal jaate hain. JSX me nahi, kyunki use pata hi nahi chalega ki element kahan khatam hua. Aakhri bracket se pehle ek slash use band karta hai:

```jsx
<input id="camper" name="camper" type="text" required />
```

Yahan aise chaar tags hain: ek `br`, ek `hr` aur do `input`. Inke baad file build hoti hai aur page dikhta hai.

**2. Do naam badlo.** JavaScript me `class` aur `for` ka apna alag matlab hai, isliye React ne `className` aur `htmlFor` naam rakhe:

```jsx
<label htmlFor="camper">Your name</label>
```

Page ko wahi saadharan `class` aur `for` milte hain. Style sheet me kuch nahi badalna.

## Aam galtiyan

- **Page dikhte hi ruk jaana.** `class` aur `for` reh jaayein to bhi ye page chal jaata hai. Development wala React har ek par shikayat karta hai, aur code editors unhe mark karte hain. Isiliye hamara check file ko padhta hai.
- **`htmlfor` ya `classname` likhna.** Bade letters maayne rakhte hain. Chhoti spelling React nahi jaanta, isliye label kisi field se nahi judta aur uske shabdon par click karne se kuch nahi hota. Jab tak koi click na kare, pata bhi nahi chalta.
- **Mushkil tag ko hata dena.** `<br />` ke bina error to chala jaata hai, par samay aur shawl wali baat ek hi line me mil jaate hain.

`<input></input>` bhi sahi hai. Log chhota roop hi likhte hain.

## Poora solution

[[code-tabs]]
