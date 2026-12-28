## Idea

Driver ke baare me sab kuch line ko pata hai. Panel ko bas ek baat aur chahiye: kaunsa driver khula hai. Isliye sirf id rakho. Component jab bhi chalta hai, panel ka driver line me se dhoondh liya jaata hai, aur wo hamesha sabse naya hota hai.

## Kadam dar kadam

**1. Do state: line, aur ek id.**

```jsx
const [line, setLine] = useState(drivers);
const [openId, setOpenId] = useState(null);
```

**2. Khule driver ko dhoondho.**

```jsx
const open = line.find((driver) => driver.id === openId);
```

Koi khula na ho, ya driver ja chuka ho: `find` `undefined` deta hai, aur panel kehta hai `Choose a driver`. Isliye Leaves the stand ko driver sirf line se nikaalna hai. Panel khud band ho jaata hai.

**3. Trip se nayi line ke aakhir me naya driver banta hai.**

```jsx
const others = line.filter((other) => other.id !== driver.id);
setLine([...others, { ...driver, trips: driver.trips + 1 }]);
```

Id wahi hai jo pehle thi, isliye panel driver ko nayi jagah par bhi dhoondh leta hai.

**4. Duty ek driver ko badalti hai, jagah kisi ki nahi.** `map` nayi line deta hai. Sirf sahi id wale driver ki jagah uski badli hui copy aati hai.

**5. New day** bas `setLine(drivers)` hai. Ye isliye chalta hai kyunki `drivers` ke andar kabhi kisi ne kuch likha nahi.

## Aam galtiyan

- **Poora driver doosri state me.** Trip done ke baad line me naya driver hai, par panel ke paas purana hi hai. Wo `2 trips` kehta hai jabki line `3 trips` kehti hai.
- **Use haath se theek karna.** Agar Trip done khule driver ko bhi set kare, to Raju Yadav ki trip panel me Raju ko khol deti hai, jabki tum Salim Khan ko dekh rahe the.
- **Line me jagah ko choice banana.** Driver aakhir me jaata hai, koi aur us jagah par aa jaata hai, aur panel use dikhata hai.
- **`driver.trips += 1`.** Din bhar page sahi dikhta hai. Par ye wahi driver hai jo `drivers.js` me hai, isliye New day kal ki trips ke saath shuru hota hai.

## Poora solution

[[code-tabs]]
