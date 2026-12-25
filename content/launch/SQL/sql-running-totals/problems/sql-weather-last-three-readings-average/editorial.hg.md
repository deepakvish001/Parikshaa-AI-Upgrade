## Samasya

**Har station ke liye har temperature ka average usse pehle ki do readings ke saath lo.**

## Samasya samjho

Window teen **readings** ki hai, teen calendar din ki nahi. Missing din se farak nahi padta. NULL temperature matlab failed sensor, isliye wo teen me jagah nahi leta aur output me uski row nahi aati.

> **Note:** `AVG` NULL ko chhod deta hai, par `ROWS` frame us row ko ginta hai. Tab teen rows se sirf do temperature mil sakte hain.

## Hal tak pahuncho

**Kyun ye example?** Ek station 24, 27, 21 padhta hai, phir sensor fail, phir 30. Aakhri average me 27, 21 aur 30 aane chahiye.

Pehle `WHERE max_temp IS NOT NULL` se filter karo. `WHERE` window functions se pehle chalta hai, isliye frame ko sirf asli readings dikhti hain. Phir har station ke liye alag se do pichhli rows aur current row maango. Station ki shuruat me frame bas chhota hota hai, aur `AVG` jitni values hain unse divide karta hai.

> **Note:** `3 PRECEDING` wale frame me chaar rows hoti hain. Current row bhi gino.

## Code likho

Pehla tab sliding frame use karta hai. Dusra har reading ko purani readings se join karta hai aur unhe rakhta hai jinke aur ab ke beech teen se kam readings hain.

[[code-tabs]]

## Jaancho aur seekho

Us station ke filtered temperature 24, 27, 21, 30 hain. Average 24, 25.5, 24 aur 26 aate hain.

**Time complexity:** window ko ek sort chahiye, `O(N log N)`, phir wo har station par slide karta hai. Join wala version har reading ke liye bahut si purani rows check karta hai aur lambi history par kaafi dheema hai.

Common galtiyan: window ke baad filter karna, haath se 3 se divide karna, aur `PARTITION BY` chhod dena.
