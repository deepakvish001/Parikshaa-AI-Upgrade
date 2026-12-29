**`components/ward-map-box.tsx` me button wala box poora karo** taaki heavy map tabhi load ho jab reader maange. Map taiyaar hai: `components/ward-map.tsx` ka `WardMap`. Wo sirf browser me chalta hai.

**Button wala box poora karo, `components/ward-map-box.tsx` me.** Map taiyaar hai: `components/ward-map.tsx` me `WardMap`. Wo sirf browser me chalta hai.

- Shuru me ek button **Show the map** hai aur map ka kuch bhi nahi. Map ka code abhi na load hona chahiye, na chalna chahiye. (Jab wo chalta hai, to page ke `<html>` par `data-map="loaded"` laga deta hai.)
- **Show the map** dabane se map aata hai. Phir button par **Hide the map** likha hota hai.
- **Hide the map** map ko hata deta hai, aur button par phir **Show the map** aa jaata hai, jitni baar chaaho.
- Jab tak map nahi aata, uski jagah par `The map is coming` text hota hai. Us element ko `map-place` class do: isse wo map jitna bada hota hai, aur map aane par neeche kuch nahi uchhalta.
- Offices ek link share karte hain, `/?map=open`. Tab page `openAtFirst` ko `true` deta hai, aur map bina button dabaye aata hai. Us link par server ke jawab me `The map is coming` pehle se hota hai, aur server ko map ka code nahi chalana chahiye.

Example: `/` par button dabate hi `The map is coming` turant dikhta hai, aur thodi der me usi jagah par map hota hai.
