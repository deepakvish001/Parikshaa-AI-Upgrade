Camp desk ke tokens `unstable_cache` me tag `tokens` ke saath rakhe jaate hain, kyunki kai screens dikhati hain. Abhi doctor **Call the next one** dabata hai, page nahi badalta, aur dobara dabane par koi chhoot jaata hai. Button aur deewar ka bada button dono `POST /api/next` call karte hain. **`components/call-next.tsx` aur `app/api/next/route.ts` poora karo**:

- Dabane ke baad desk ka page naya token aur chhoti list dikhata hai.
- Page **dobara load nahi hota**. Doctor jo note likh rahe hain wo waisa hi rehta hai.
- Hall ki screen, `/hall`, bhi naya token dikhati hai, tab bhi jab use ek minute pehle khola tha.
- Deewar wala button dabe, to **agla** insaan jo page kholta hai use naya token milta hai.
- Kaam chalte waqt button disabled hota hai aur `Calling…` kehta hai. Naya token page par aane par wo phir `Call the next one` ban jaata hai. Do jaldi clicks ek hi insaan ko bulate hain.
- Koi na bache to `/api/next` `409` deta hai. Tab page `role="alert"` wale element me `Nobody is waiting` kehta hai, agle press tak.

**Example.** Page par `At the desk: token 14` hai, aur 15, 16 aur 17 wait kar rahe hain. Doctor note likhkar button dabate hain. Page par `At the desk: token 15` hai, do wait kar rahe hain, aur note wahin hai.
