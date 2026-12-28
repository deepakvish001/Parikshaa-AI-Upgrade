Nagpur ke ek bus depot ka manager har subah kal ki report kholta hai. Report nau baje se pehle chahiye, par har mahine wo aur der lagati hai: har trip ke liye program store se baar-baar poochta hai. **`report.js` me `dayReport(day)` dobara likho**, taaki ek report **store ko zyada se zyada 4 call** kare, trips 3 hon ya 300.

`GET /report?day=2026-11-13` ka jawab bilkul wahi rahe jo aaj hai:

```json
{"day": "2026-11-13", "tickets": 4, "collected": 8000,
 "trips": [{"trip": "T9", "route": "31", "conductor": "Vaishali Raut", "tickets": 4, "collected": 8000, "topStop": "Medical Square"}],
 "conductors": [{"name": "Vaishali Raut", "trips": 1, "collected": 8000, "bonus": 120}]}
```

- Paisa paise me hai. Bonus har sale ka 1.5% hai, aur **har sale par alag** round hota hai.
- `trips` store ke order me hi rehte hain. Jis trip me kuch nahi bika, usme `0`, `0` aur `topStop` me `null` hai.
- `topStop` wo hai jahan sabse zyada tickets bike; barabar hon to jahan pehle bika.
- Bina conductor wale trip me `null` hai, aur `conductors` me uski koi row nahi. Store us conductor ko nahi jaanta, to naam ki jagah id aati hai.
- `conductors` me har **id** ki ek row hai, sabse zyada paisa pehle; barabar ho to jiska trip pehle aata hai.
- Jis din koi trip nahi: zero aur khaali lists.

Har report sab kuch naye sire se padhti hai: abhi-abhi hui sale, ya abhi theek kiya gaya naam, usme hona chahiye.

`store.js` me aise functions hain jo kai ids ek saath lete hain; wo kya lautate hain, wahin dekho. Sirf isi file ke functions se padho, `data.json` se kabhi nahi. `GET /calls` batata hai ki pichli report ne kitne call kiye. `server.js` `process.env.PORT` par sunta hai. Aap `express` use kar sakte hain.
