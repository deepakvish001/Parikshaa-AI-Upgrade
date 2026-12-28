Society ka guard parking slots ke baare me notes likhta hai. Abhi saare slots ka ek hi form hai: ek kholo to sab khulte hain, ek me likho to sab me likha jaata hai. **`parking.jsx` aur `slot-row.jsx` badlo** taaki har slot ka apna ho. Baaki files fixed hain. Labels, classes aur id `count` waise hi rakho.

- **Note** apne slot ka form kholta aur band karta hai. Kai saath khul sakte hain, apne-apne shabdon ke saath.
- Form **band** karne par shabd rehte hain: dobara kholo to milte hain.
- **Save**, ya field me Enter, shabd usi row me dikhata hai, class `note` ke saath. Form khula rehta hai. Khaali field se note nahi rehta.
- **By slot** aur **By flat** rows ko order me lagate hain, sabse chhota number pehle. **Register** phir se `slots.js` wala order deta hai.
- **Take out** row hata deta hai.
- **Sort karne ya row hatane ke baad** baaki har slot ka khula form, aadhe shabd aur note usi ke rehte hain.

**Example.** Slot 5 aur 3 ka Note dabao. Slot 5 me `Guest till 6` likho, slot 3 me `Oil on the floor`, aur slot 3 save karo. Note sirf slot 3 par hai; `Guest till 6` ab bhi apne form me hai. **By slot** phir 3, 5, 7, 9, 12 deta hai.
