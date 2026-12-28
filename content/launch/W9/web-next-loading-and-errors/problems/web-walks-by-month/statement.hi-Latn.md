`/walks?month=may` page club ke ek mahine ke walks dikhata hai. Jis guide ko ye pata hain wo aksar garden me kahin hota hai, isliye jawab me der lagti hai. Do baatein logon ko pareshaan karti hain:

- Pehli visit me page tab tak safed rehta hai jab tak guide jawab na de.
- Koi **June** par click karta hai. Heading aur May ke walks wahin rehte hain, aur kisi ko pata nahi chalta ki click hua ya nahi.

**`app/walks/page.tsx` badlo.** Baaki files taiyaar hain. `WalkList` ek aisa hissa hai jo guide ke jawab tak taiyaar nahi hota.

- Jab guide ko dhoondha ja raha hai, visitor ke paas heading `Walks in June` aur mahinon ke links **pehle se** hain. Sirf walks ki jagah page kehta hai `Asking the guide…`.
- Mahina **har** baar badalne par purane mahine ke walks **turant** chale jaate hain. Nayi heading aur `Asking the guide…` tab tak rehte hain jab tak naye walks na aayein.
- Wait karte hue koi doosra mahina chuna ja sakta hai.
- Jawab aa jaaye to har walk ek `<li>` hai, aur `Asking the guide…` chala jaata hai. Page dobara load nahi hota.

Dheere aazmaane ke liye: `POST /gate` `{"shut": true}` ke saath guide ko rok leta hai, `{"shut": false}` jawab jaane deta hai. `GET /visit?path=/walks` dikhata hai ki visitor ko pehle kya milta hai.
