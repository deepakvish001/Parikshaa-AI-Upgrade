## Idea

Props cheezein neeche le jaate hain, ghar se buttons tak. Button dabne ki khabar ko ulta jaana hai, upar ghar tak. Iske liye ghar har button ko ek function deta hai. Button ko nahi pata ki lift kya hai. Use bas itna pata hai: jab koi mujhe dabaye, main `onCall` ko apne floor ke saath call karta hoon.

## Kadam dar kadam

**1. Props dikhao.** `Floor {floor}` text hai, aur `aria-pressed={isHere}` attribute me `true` ya `false` likhta hai. Style sheet isi attribute ko dekhti hai, aur screen reader ise padhkar sunata hai.

**2. `onClick` ko aisa function do jo call kare.**

```jsx
<button type="button" onClick={() => onCall(floor)}>
```

Ise do hisson me padho. `() => …` ek naya function hai, aur button banate waqt wo sirf diya jaata hai. `onCall(floor)` uske andar hai, isliye wo button dabne ka intezaar karta hai.

**3. Ek baar dabne ka raasta dekho.** Dabne par tumhara function chalta hai. Wo `onCall(4)` call karta hai, jo ghar me `sendLift` hai. Ghar 4 yaad rakhta hai aur khud ko dobara banata hai. Ab floor 4 ke button ke liye `isHere` true hai aur baaki sab ke liye false. Purani light tumhe bujhani nahi padi.

## Aam galtiyan

- **`onClick={onCall(floor)}`.** Ye function ko button bante waqt hi call kar deta hai, jab kisi ne dabaya bhi nahi. Paanchon buttons ek saath lift bulate hain, aur aakhri jeetta hai: sign par floor 0 hai, jabki kisi ne dabaya nahi. Aur dabane par kuch nahi hota, kyunki `onClick` ko function nahi mila, sirf wo mila jo `onCall` wapas deta hai.
- **`onClick={onCall}`.** Ab function to diya, par React use apne argument ke saath call karta hai, yaani click ke event ke saath. Sign par `The lift is at floor [object Object]` aata hai.
- **`onClick={() => onCall}`.** Dabne par aisa function chalta hai jo `onCall` ka sirf naam leta hai. Brackets ke bina kuch call nahi hota, aur lift wahin khadi rehti hai.
- **`onClick` wala `div`.** Dikhta waisa hi hai aur mouse se chalta hai. Par Tab use chhod deta hai, aur Enter se kuch nahi hota. `button` ye dono khud kar leta hai.

## Poora solution

[[code-tabs]]
