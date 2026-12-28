## Script ke liye ek baar, patti ke liye har baar

Yahan do kaam hain. Script ko **ek baar chalna** hai. Mausam ko **har patti ke liye likhna** hai, aur reader jab bhi us page par aata hai, patti nayi banti hai.

`next/script` ka `Script` dono ko alag rakhta hai. Wo yaad rakhta hai ki kaunse address load ho chuke, isliye doosri patti se doosra run nahi hota. Aur usme do moments hain jinka use kar sakte ho:

- `onLoad` tab aata hai jab script load ho jaati hai. Yaani ek baar.
- `onReady` us load ke baad aata hai, **aur baad me har baar jab component dikhta hai**.

`onLoad` se tumhari desk par sab sahi lagta hai: page kholo aur mausam dikh jaata hai. Jo reader notices par jaakar wapas aata hai use `The weather is coming` hi milta hai, hamesha ke liye. Aisi report aksar in shabdon ke saath aati hai: "kabhi kabhi hota hai, reload se theek ho jaata hai". Ye us code ka achha nishaan hai jo ek baar chalta hai jabki use har baar chalna chahiye.

Effect me haath se script tag jodne par ulti galti hoti hai. Har patti bharti hai, aur har patti ek aur run ka kharcha laati hai.

## Page ke baad

`strategy` batati hai ki script kab aaye. Default `afterInteractive` use tab load karta hai jab page clicks ka jawab dene lage. Aam script tag HTML me hota hai, aur browser wahin ruk jaata hai jab tak partner jawab na de. Kisi subah partner slow hua to tum bhi slow. Jin cheezon ki kisi ko jaldi nahi, jaise chat box, unke liye `lazyOnload` aur bhi rukta hai, jab tak browser ke paas koi aur kaam na bache.

`onLoad` aur `onReady` functions hain, isliye wo sirf client component me chalte hain.

[[code-tabs]]

Kaam par `onError` ko bhi ek text do, jaise "No weather right now". Partner ka server tumhare server se zyada baar band hota hai, aur tab patti ko koi vaada nahi karna chahiye.
