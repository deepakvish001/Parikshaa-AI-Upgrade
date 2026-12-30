Hostel cricket league ke live score. Events likhe jaate hain, aur jo phone match ko follow karte hain wo bajte hain.

Kaam `{{main}}` me hai. **Aap sirf `{{main}}` badalte ho, aur kuch nahi.**

## Log kya kehte hain

1. "Har raat server mar jaata hai. Uske paas 192 MB hain, aur jab hum chhote the tab itne me mahina nikal jaata tha."
2. "Final me maine page der se khola. Score dikhne se pehle 3,000 events load hue."
3. "Maine match chhod diya, aur phone ab bhi bajta hai. Baad me phir join kiya, aur ab har event par do baar bajta hai."
4. "School visit ke din saare bachchon ko fan card chahiye tha. Usme 90 MB lage, aur wo kabhi wapas nahi mile."
5. "Match chhe baje khatam ho gaya. Saat baje mere phone ne kaha: 70 minutes."

## Ise kya karna hai

| Request | Sahi jawab |
|---|---|
| `POST /matches`, `match` ke saath | `201`, `match`. Pehle se khula ho to `409` `match_exists` |
| `POST /matches/:match/events`, `text` ke saath | `201`, `n`, `text` |
| `GET /matches/:match/events?after=7` | `200`, `events` jinka `n` 7 se upar hai, sabse purana pehle, aur `missed` |
| `POST /matches/:match/phones`, `phone` ke saath | `200`, `{}`: ye phone join karta hai |
| `DELETE /matches/:match/phones/:phone` | `200`, `{}`: wo chhod deta hai |
| `DELETE /matches/:match` | `200`, `{}`: match band ho gaya |
| `GET /cards/:name` | `200`, `card` |

Jo match khula nahi hai, uske liye pehle aur aakhri ko chhod kar har ek `404` aur `no_such_match` deta hai.

## Niyam

1. Match ke events 1 se gine jaate hain, bina kisi khaali number ke. Sirf aakhri 100 rakhe jaate hain. `missed` matlab `after` ke baad ke kitne events ab nahi hain. `after` na ho to wo 0 hai.
2. Khula match har 10 minute me khud ek event likhta hai: `10 minutes`, `20 minutes`, aur aise hi aage.
3. Har event join kiye hue har phone ko ek baar bajata hai, chahe usne do baar join kiya ho. Jo phone chhod gaya wo nahi bajta.
4. Phone chala gaya ho to `send` mana karta hai. Tab wo match se hata diya jaata hai, jab tak wo phir join na kare.
5. Jo 50 naam sabse baad me maange gaye unke card rakhe jaate hain. Wo phir se nahi bante, aur koi doosra card nahi rakha jaata.
6. Band match khatam hai: na event, na ghanti. Phir se khula to shuru se shuru hota hai.
7. Har tarah ke burst ke baad program zyada se zyada 60 MB pakad kar rakhta hai.

## Aazmane ke liye

`POST /burst`, `kind` ke saath, ek second me poora season khel deta hai: `events`, `phones`, `lost`, `cards` ya `matches`. `GET /memory` batata hai ki kitne `mb` pakde hue hain, `GET /drawn` ki kitne card bane, `GET /phones/:phone` ki phone ne kya suna (`heard`). `POST /clock` samay ko `ms` aage badhata hai, aur `POST /phones/:phone` phone ko `on` ya band karta hai.

## Aapko kya mila hai

| Call | Kya karta hai |
|---|---|
| `{{every}}` | `work` ko baar-baar bulata hai, jab tak aap wo na bulao jo usne diya tha |
| `{{draw}}` | Card banata hai. Bhaari kaam |
| `{{send}}` | Phone bajata hai. Wo chala gaya ho to mana karta hai |
