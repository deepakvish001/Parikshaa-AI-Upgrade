## Pehle tukde, phir tree

Text ko space par kaatna pehli query me chalta hai aur doosri me toot jaata hai: `city='New Delhi'` me text ke andar space hai aur sign ke aas-paas nahi. Isliye do kadam me padho. Pehla kadam letters par ek baar chalta hai aur token banata hai: shabd, number, text, sign, har ek apni jagah ke saath. Doosra kadam phir kabhi letter nahi dekhta.

Har token ko pata hai ki wo kahan shuru hua, isliye baad ka har error ye muft me bata sakta hai. Jagah baad me dhoondho, query me galat shabd khoj kar, to galat wala milta hai jaise hi shabd do baar likha ho.

## Grammar ki har line ka ek method

Condition ke liye grammar me teen line hain, aur ye sajawat nahi hai. `OR` `AND` se banta hai, `AND` test se, aur test bracket me poori condition ho sakta hai. Har ek ka ek method likho aur unhe ek doosre ko bulane do. Tab `a OR b AND c` apne aap `a OR (b AND c)` ban jaata hai, bina kisi niyam ke ki pehle kaun, kyunki call ki shakal hi ye keh deti hai. Ise **recursive descent** kehte hain, aur kitne bhi gehre bracket iske saath aate hain.

Jaldi wala raasta ye hota ki query ko code bana do aur language use chala de. Tab jo sawaal poochh sakta hai wo aapke server par program bhi chala sakta hai. Parser wahi leta hai jo grammar kehti hai, aur kuch nahi.

## NULL matlab hume nahi pata

Kya anjaan number 67 se alag hai? Hum nahi keh sakte, isliye wo row jawab me nahi hai. Wo `= 67` ke jawab me bhi nahi hai. Isi wajah se table ke do aadhe hisse hamesha poori table nahi bante. Code me ye ek line hai, par use har tulna se pehle hona chahiye.

## Har line rows ki ek list se banti hai

Seedhi rows, group, aur sabka ek jod, ye teen program lagte hain. Ye ek ban jaate hain agar jawab ki har line ko rows ki ek **list** se bana dekho: ek row ki list, ek group, ya sab kuch. Khaali table ka `COUNT` tab bina alag case ke 0 hai, kyunki ek list hai aur wo khaali hai. `GROUP BY` ke saath list hai hi nahi, isliye line bhi nahi.

Phir kaam ka order: chhaano, group karo, sort karo, kaato, aur columns sabse aakhir me chuno. Pehle chun liye to aap us column se sort nahi kar sakte jo dikhta nahi.
