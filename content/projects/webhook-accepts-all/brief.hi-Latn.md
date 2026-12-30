## Background

Mithai ki ek chhoti dukaan apne dabbe ek delivery partner se bhejti hai. Rider dabba uthata hai ya de deta hai, to partner dukaan ko ek message bhejta hai, yaani **webhook**, aur customer ko SMS jaata hai. Har message par signature hota hai, taaki koi aur na bhej sake. Kam se kam sab yahi sochte the.

## Aapka kaam

Code likha hua hai aur zyada tar din chalta hai. Par log shikayat karte hain: jo parcel dukaan se nikla hi nahi wo "delivered" ho gaya, asli message mana ho jaate hain, aur ek security tester ne notes bheje hain. Wo kya kehte hain padho, har ek ki wajah dhoondho, aur theek karo. Jo sahi tha wo sahi hi rehna chahiye.

## Ye kya jaanchta hai

- Pakka karna ki message kisne bheja, aur kab
- Shikayat se us line tak pahunchna jo uski wajah hai
- Secret key badalna, ek din bhi khoye bina
- Mana karna, par jise mana kiya uski madad kiye bina
