**`app/walks/page.tsx` badlo taaki ek mahine ke walks wala page, jaise `/walks?month=may`, walks load hote waqt bhi baaki cheezein turant dikhaye.** Guide ke jawab me der lagti hai. Abhi pehli visit me page safed rehta hai, aur **June** par click ke baad May ke walks wahin rehte hain. Baaki files taiyaar hain; `WalkList` aisa component hai jo guide ke jawab tak taiyaar nahi hota.

- Guide se poochte waqt visitor ke paas heading `Walks in June` aur mahino ke links **pehle se** hain. Sirf walks ki jagah `Asking the guide…` likha hai.
- **Har** mahina badalne par purane mahine ke walks **turant** chale jaate hain. Nayi heading aur `Asking the guide…` naye walks aane tak rehte hain.
- Wait karte hue doosra mahina chuna ja sakta hai.
- Jawab aane par har walk ek `<li>` hai aur `Asking the guide…` chala jaata hai. Page dobara load nahi hota.

Dheere try karne ke liye: `POST /gate` `{"shut": true}` ke saath guide ko rok leta hai, `{"shut": false}` jawab jaane deta hai. `GET /visit?path=/walks` dikhata hai ki visitor ko pehle kya milta hai.
