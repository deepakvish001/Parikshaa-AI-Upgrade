Yatri is form se dharamshala me room maangte hain, aur office sirf neeche ki slip padhta hai. Form bana hua hai, par slip kabhi badalti nahi. **`room-form.jsx` me component `RoomForm` ko chalao.** Baaki files fixed hain. Labels aur id `slip` waise hi rakho.

**Pehli values:** Name khaali, Pilgrims `2`, Room `Fan room`, Arrival `Morning`, dono boxes bina tick.

**Slip** `#slip` hamesha form ke peeche chalti hai, pehle chahe jo badla jaaye. Uske hisse comma aur space se jude hain, is order me:

1. naam
2. pilgrims: `4 pilgrims`, par `1 pilgrim`
3. room, phir arrival, jaise form me unke naam hain
4. `ground floor`, sirf jab wo box tick ho
5. `extra blankets`, sirf jab wo box tick ho

Name ya Pilgrims khaali ho to slip kehti hai `Write the name and the pilgrims`. Baaki choices phir bhi bani rehti hain.

**Start again** poore form ko pehli values par le jaata hai, aur slip ko bhi.

**Example.** Naam `Savitri` likho: `Savitri, 2 pilgrims, Fan room, Morning`. Ab Pilgrims `4` karo aur Ground floor tick karo: `Savitri, 4 pilgrims, Fan room, Morning, ground floor`.
