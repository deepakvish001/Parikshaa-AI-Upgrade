## Har picture ke liye chaar baatein

`Image`, `next/image` ka default export hai. Use address, width, height aur `alt` do, to wo ek aam `<img>` banata hai jisme kuch achhi aadatein pehle se hoti hain. Jaise, wo picture tabhi load karta hai jab reader uske paas pahunchta hai.

Address `/photos/river-ghat.svg` hai, `public` ke bina. Us folder ki har cheez site ki shuruaat se milti hai.

## Use size kyon chahiye

`width` aur `height` ye nahi batate ki photo kitni badi dikhegi. Wo style sheet ka kaam hai: box jitni chaudi, aur height usi hisaab se. Ye do numbers browser ko file aane se pehle **shape** batate hain, yahan teen aur do ka. Isliye browser sahi jagah khaali rakhta hai, aur photo ke neeche ka text kabhi nahi hilta.

Numbers ulte kar do to tez laptop par kuch galat nahi dikhta: file aate hi uska apna shape chalta hai. Slow phone par ek oonchi khaali jagah achanak chaudi ho jaati hai, theek tab jab koi padh raha hota hai. Isliye ye galti aksar sirf readers ko dikhti hai.

## alt me kya likhein

Photo ko thode shabdon me batao, caption mat dohrao. Screen reader dono padhta hai, to reader ek hi vaakya do baar sunega aur phir bhi nahi jaanega ki picture me kya hai.

Drawn line ka koi matlab nahi, isliye uska `alt` khaali hai. Khaali hona aur na hona alag baat hai. `alt=""` ho to screen reader picture ko chhod deta hai. `alt` ho hi na, to wo file ka naam padh sakta hai. Yahan TypeScript madad karta hai: `alt` ke bina `Image` build hi nahi hota.

[[code-tabs]]

Kaam par files zyada tar JPG photos hoti hain, aur tab `next/image` chhoti screens ke liye chhoti copies bhi banata hai. SVG ek drawing hai jo har size me fit hoti hai, isliye wo jaisi hai waisi bheji jaati hai.
