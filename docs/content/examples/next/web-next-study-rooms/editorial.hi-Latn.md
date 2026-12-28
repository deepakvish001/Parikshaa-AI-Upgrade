## Do hisse

App Router me page ek server component hota hai. Wo `async` ho sakta hai, isliye `app/page.tsx` `getRooms()` ka await karta hai aur wo code browser tak kabhi nahi jaata. Typing aur tick ke liye state chahiye, aur state sirf client component me rehti hai, isliye `components/room-finder.tsx` `"use client"` se shuru hota hai.

Client component bhi ek baar server par draw hota hai. Isi wajah se rooms pehle HTML me hote hain, jabki finder client component hai.

## Line ke paar kya jaata hai

Client component ke props page me likhe jaate hain, taaki React browser me page ko sambhal sake. Agar page rooms ko jaise ke taise de de, to har reader page ke source me door codes dhoondh sakta hai, bhale hi screen par kuch na dikhe. Isliye page naye objects banata hai jinme sirf chaar field hain jo reader dekh sakta hai. TypeScript yahan madad nahi karta: ek field zyada wala object bhi type me fit ho jaata hai.

## Filter

Likha hua text aur checkbox state hain. List har baar unse nikaali jaati hai, isliye dono filter kabhi alag baat nahi kah sakte.

[[code-tabs]]
