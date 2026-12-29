**`order-form.jsx` me `OrderForm` ko aise badlo ki do optional hisse tabhi hon jab insaan ko chahiye.** Money order form me ek message aur postman ke liye secret word hai, abhi dono hamesha khule hain. File `post-counter.jsx` di hui hai; use padhna zaroori nahi.

Tumhare component ko do props milte hain jo true ya false hain. Button aur tick box unhe pehle se badalte hain. Saare labels, names aur classes waise hi rakho.

**Message** (`Your message` aur `Signed by`) tabhi dikhta hai jab `messageOpen` true ho. Button **Message** use mod deta hai aur phir khol deta hai.

- Modne aur kholne ke baad dono fields me wahi hota hai jo likha tha.
- Jab wo muda ho, Tab key uske fields ko chhodkar aage jaati hai.
- Muda hua message bhi **Hand over** se counter par jaata hai.

**Secret** (`Secret word` aur uske neeche ki line) tabhi hota hai jab `secretWanted` true ho.

- Tick na ho to field page par hai hi nahi, chhupa hua bhi nahi, aur **Hand over** wo word nahi bhejta.
- Naye tick ke baad field khaali hota hai.

**Example.** Message me `Happy birthday` likho, use modo aur kholo: `Happy birthday` ab bhi wahin hai. Secret word me `mango` likho, tick hatao aur phir tick karo: field khaali hai.
