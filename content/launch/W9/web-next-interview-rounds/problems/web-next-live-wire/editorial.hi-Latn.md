## Kaagaz se shuru karo

Ye task ek button wali list jaisa dikhta hai. Mushkil hissa time hai: teen cheezein kisi bhi order me ho sakti hain, ek press, ek jawab, ek nayi report. Strong candidate wire ko ek lambi patti ki tarah banata hai aur kehta hai: "Mere page ke paas uska ek tukda hai, bina gap ke. Wo apne do siron par badhta hai, aur kahin nahi."

Phir likho ki kya yaad rakhna hai, aur usse kya nikalta hai.

| Yaad rakha | Usse padha |
|---|---|
| page ki reports | sabse nayi id, sabse purani id |
| aur purani hain ya nahi | end |
| purana load: idle, loading, failed | kaunsa button, alert |
| bell ki ginti, aur kis report se gini gayi | kitni intezaar me hain |

Load ke liye ek shabd, teen booleans nahi: tab `loading` aur `failed` kabhi saath me true nahi ho sakte.

## Neeche: report se aage badho, number se nahi

`skip=5` ka matlab hai "upar se chhathi", aur upar ka sira khisakta hai. Do nayi reports ke baad chhathi wo hai jo reader ke paas pehle se hai. Id se doubles chhupane par page theek dikhta hai, par chhe nayi reports ke baad press paanch jaani hui reports laata hai, jaise kuch hua hi nahi. Page ki aakhri report ke saath `before=` hamesha sahi hai, upar kuch bhi aaye. Ise cursor kehte hain.

## Teen chhote sawaal

**Do baar dabaya to?** Load chal raha ho to doosra press wapas laut jaata hai. React pehle press ko doosre ke aane se pehle draw kar chuka hota hai, isliye yahan state kaafi hai.

**Fail hua to?** `fetch` 503 par throw nahi karta. `ok` dekho, warna error ko khaali jawab samjha jaayega, aur reader ko bataya jaayega ki bas itna hi tha. List tabhi badlo jab jawab sahi ho; phir Try again ko apna alag code nahi chahiye.

**Beech me kuch aur ho gaya to?** Jo function intezaar kar raha hai, use list waisi hi dikhti hai jaisi press ke waqt thi. `setReports([...reports, ...items])` wahi purani list wapas rakh deta hai, aur beech me dikhi nayi reports gayab. React ko function do: use list waisi milti hai jaisi abhi hai.

## Upar: gino, phir maango

Kisi ki aankhon ke neeche se list khiskana theek nahi, isliye nayi reports sirf bataayi jaati hain. Status element text badalne se pehle page par hona chahiye, warna kai screen readers kuch nahi bolte. Ek jawab me paanch reports hoti hain; busy minute ke baad tab tak poocho jab tak `more` false na ho, warna ek gap ban jaata hai jo kisi ko nahi dikhta. Aur ginti us report ke saath rehti hai jahan se gini gayi: nayi reports dikhne ke baad purani ginti phir nahi aani chahiye.

Page me `readWire()` pehli paanch reports HTML me deta hai. Par `dynamic = "force-dynamic"` (ya `await connection()`) ke bina ye page build ke waqt draw hota hai, aur har reader usi subah ki reports se shuru karta hai.

[[code-tabs]]

## Aage kya

Batao ki kya test karoge: ek load roko, nayi reports dikhao, load ko jaane do. Ye order sabse zyada galtiyan pakadta hai. Phir wo batao jo brief me nahi hai: report jo badli ya wapas li gayi, aakhri button hatne par focus, bahut lambi list, aur doosre page se Back. Is aakhri ke liye list ko page ke upar ya address me rehna hoga. Kai teams iske liye library leti hain, jaise TanStack Query ki infinite queries, aur nayi lines baar baar poochne ke bajaye server-sent events se bhejti hain.
