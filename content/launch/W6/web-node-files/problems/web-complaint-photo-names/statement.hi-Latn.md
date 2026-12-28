Sarayu hostel ke students apni complaints ke saath photos bhejte hain. Wo `photos` ke andar folders me rakhi hain, jo `tools` folder ke paas hai. Tenzin type karte hain ki `photos` se dekho to photo kahan hai:

```
node tools/photo.js fan/room-12.JPG
```

**`tools/photo.js` poora karo.** Ye print hota hai:

```
Name: room-12
Kind: photo
File: photos/fan/room-12.JPG
```

Program kuch kholta nahi, isliye photo ka wahan hona zaroori nahi.

- **Name** file ka apna naam hai, ending ke bina. Ending aakhri dot se shuru hoti hai: `room.12.jpg` se `room.12`. Jis naam me dot nahi, uski ending nahi.
- **Kind** `kinds.js` se aata hai. Ending me capital letters se farq nahi padta. Ending na ho, ya us list me na ho: `unknown`.
- **File** hostel ke folder se path hai, akshar jaise type hue, aur har `..` suljha hua: `fan/../tap/leak.png` se `photos/tap/leak.png`.
- **Sirf wahi chalega jo `photos` ke andar hai.** `../keys.txt` bahar le jaata hai. `../photos-old/tap.jpg` bhi, jo doosra folder hai, aur `/keys/tap.jpg` bhi, jo disk ki jad se shuru hota hai. Tab standard output khaali rehta hai, standard error par `Not in photos: ../keys.txt` aata hai, word jaisa type hua tha, aur exit code 1 hota hai.
- Program **kisi bhi folder se shuru ho**, jawab wahi rahe.

**`node:path` se**, `join` ke saath:

| Call | Kya milta hai |
|---|---|
| `basename("a/tap.png")` | `tap.png` |
| `basename("a/tap.png", ".png")` | `tap` |
| `extname("a/tap.png")` | `.png` |
| `resolve("/home/meera", "../raju")` | `/home/raju` |
| `relative("/home", "/home/raju/a")` | `raju/a` |
