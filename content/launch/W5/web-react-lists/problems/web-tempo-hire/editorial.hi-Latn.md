## Idea

Picker aur card saath-saath khade hain. Ek doosre ke andar nahi dekh sakta, isliye picker me rakhi choice card ko pata nahi chalti. Use dono ke upar wale sabse paas ke component me rakho, `Booking` me. Wahan se value dono ke paas neeche jaati hai, aur dono apna badlaav upar bhejte hain.

## Kadam dar kadam

**1. Ek hi state, parent me.**

```jsx
const [vehicle, setVehicle] = useState(vehicles[0]);
```

**2. Value neeche, badlaav upar.** Dono hisson ko gaadi aur wahi ek function milta hai:

```jsx
<VehiclePicker chosen={vehicle} onChoose={setVehicle} />
<FareCard vehicle={vehicle} onChoose={setVehicle} />
```

Ab picker me koi state nahi hai. Button `onChoose(vehicle)` bulata hai, parent phir se draw hota hai, aur dono hisse usi pal nayi choice dikhate hain.

**3. Baaki sab nikaal lo.** Agla size `vehicles[vehicles.indexOf(vehicle) + 1]` hai. Aakhri ke baad ye `undefined` hai, aur button disabled ho jaata hai. Fare page me kiya gaya hisaab hai, state nahi.

**4. Distance ko card me rehne do.** Kisi aur ko uski zaroorat nahi. Sirf wahi state upar jaati hai jo do hisson ki saanjhi hai.

## Aam galtiyan

- **Card me `useState(vehicle)`.** `useState` apni value sirf pehle draw par dekhta hai. Card pehli gaadi par hi ruka rehta hai.
- **Choice picker me bhi aur parent me bhi.** Sab theek lagta hai, jab tak One size bigger ek ko badalta hai aur doosre ko nahi.
- **Card par `key={vehicle.id}`.** Card nayi gaadi to dikhata hai, par wo naya card hai, aur tumhare 25 km gaye.
- **Fare ko state banana.** Phir har badlaav ko use set karna yaad rakhna padta hai.

## Poora solution

[[code-tabs]]
