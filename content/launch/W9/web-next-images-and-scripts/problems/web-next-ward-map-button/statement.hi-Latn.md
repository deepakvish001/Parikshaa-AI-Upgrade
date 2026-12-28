Nadipur me paanch naye ward offices khule hain, aur Nadipur Today batata hai ki tumhara kaunsa hai. Ek map bhi hai, jisme town ka har ghar hai. Wo bhaari hai, aur zyada tar readers ko uski zaroorat nahi.

**Button wala box poora karo, `components/ward-map-box.tsx` me.** Map taiyaar hai: `components/ward-map.tsx` me `WardMap`. Wo sirf browser me chalta hai, aur tum use badal nahi sakte.

- Shuru me ek button **Show the map** hai aur map ka kuch bhi nahi. Map ka code abhi na load hona chahiye, na chalna chahiye. (Jab wo chalta hai, to page ke `<html>` par `data-map="loaded"` laga deta hai.)
- **Show the map** dabane se map aata hai. Phir button par **Hide the map** likha hota hai.
- **Hide the map** map ko hata deta hai, aur button par phir **Show the map** aa jaata hai. Ye jitni baar chaaho utni baar chalta hai.
- Jab tak map nahi aata, uski jagah par `The map is coming` text hota hai. Map aane par neeche ka kuch bhi uchhalna nahi chahiye. Isliye text wale element ko `map-place` class do. Style sheet use theek map jitna bada banati hai.
- Offices ek link share karte hain, `/?map=open`. Tab page `openAtFirst` ko `true` deta hai, aur map bina button dabaye aata hai. Us link par server ke jawab me `The map is coming` pehle se hota hai, aur server ko map ka code nahi chalana chahiye.

Example: reader `/` kholta hai aur button dabata hai. `The map is coming` turant dikhta hai, aur thodi der me usi jagah par map hota hai.
