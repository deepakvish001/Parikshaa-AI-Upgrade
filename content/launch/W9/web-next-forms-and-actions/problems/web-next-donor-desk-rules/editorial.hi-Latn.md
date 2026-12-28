## Do form, ek action

`min`, `max` aur `required` ek page ki HTML me rehte hain. Wo type karne wale ki madad karte hain: bhejne se pehle hi browser field dikha deta hai. List ki raksha wo nahi kar sakte, kyunki form unke bina bhi bheja ja sakta hai. Yahan doosra page yahi karta hai. Bahar `curl` ki ek line ya browser ke tools me ek badlav kaafi hai. Dono raaste usi action par khatam hote hain, isliye **rules action me hone chahiye**. HTML ki limits rehne do, wo suvidha ke liye hain.

## Rule jisse galat value nikal jaati hai

`Number("twenty")` `NaN` hai, aur `NaN` ke saath har comparison false hota hai. Isliye uske liye `age < 18 || age > 65` false hai, aur donor nikal jaata hai. Bachne ke do tareeke hain:

- poochho ki value kya honi chahiye: `Number.isInteger(age)` `NaN` aur `30.5` dono ke liye false hai;
- sawaal ulta karo: `!(weight >= 45)` `NaN` ke liye bhi true hai.

Khaali field se `Number("")` milta hai, jo `0` hai. Yahan neeche ki limit use pakad leti hai. Jahan 0 chalta ho, wahan pehle text dekho.

[[code-tabs]]

## Jaldi nikal jao

Har rule ka ek `return`, aur aakhri lines sirf sahi donor ke liye chalti hain. Baad me message chahiye ho, to har `return` hi uski jagah hai.
