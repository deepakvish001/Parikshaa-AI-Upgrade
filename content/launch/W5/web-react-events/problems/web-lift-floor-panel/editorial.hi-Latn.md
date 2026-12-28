## Idea

`onClick` ko ek function chahiye. Par yahan akela `onGo` kaafi nahi hai, kyunki use ye bhi sunna hai ki kaunsa floor. Isliye hum wahin ek chhota function likhte hain, `() => onGo(floor.sign)`. Panel bante waqt kuch nahi chalta. Click par React chhote function ko call karta hai, aur wo sahi sign ke saath `onGo` ko call karta hai.

## Kadam dar kadam

**1. Dekho ki row ko pehle se kya pata hai.** `map` ke andar naam `floor` isi ek row ka floor hai:

```jsx
{floors.map((floor) => (
  <li key={floor.sign}>
```

**2. Button par chhota function likho.**

```jsx
<button type="button" onClick={() => onGo(floor.sign)}>Floor {floor.sign}</button>
```

`map` ka har chakkar ek naya function banata hai, aur har function apna `floor` yaad rakhta hai. Isliye chaar buttons ke paas chaar functions hain, aur baad me poochhna nahi padta ki kaunsa button tha.

**3. Use button par hi rehne do.** Row ka baaki hissa sirf padhne ka text hai. Doosri building me doosre floors aate hain, aur yahi line unke liye bhi chalti hai.

## Aam galtiyan

- **`onClick={onGo(floor.sign)}`.** Ye call hai, function nahi. Panel bante waqt hi lift 4 trips kar leti hai, aur uske baad buttons kuch nahi karte.
- **`onClick={onGo}`.** React ise apne event object ke saath call karta hai, sign ke saath nahi. Screen par `No such floor` aata hai.
- **Sign ki jagah list me number.** Clinic me dono kismat se ek jaise hain. Market building me `Floor B1` number 0 par hai, aur lift galat floor par jaati hai.
- **`li` par `onClick`.** Phir jagah ke naam par click bhi lift ko bula leta hai.

## Poora solution

[[code-tabs]]
