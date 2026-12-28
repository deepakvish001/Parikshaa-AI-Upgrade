## Idea

Parent ek kadam hai. Poore raaste ke liye, ya neeche ki har cheez ke liye, har level par phir poochna padega. Isliye har shelf apne **saare kadam ek hi text me** rakhe, yaani apna path: `"/phones/redmi/note-13/"`. Upar ka raasta shelf me hi likha hai, aur uske andar ki har cheez ka path uske path se **shuru hota hai**.

## Ek-ek kadam

**1. Jodna.** Naya path hai parent ka path, id aur ek slash. `_id` unique hai, isliye li hui id ko database khud mana karta hai, chahe do log ek saath maangein.

**2. Raasta padhna.** Path ko ids me kaato, un shelves ko ek `$in` se lao, aur unhe path ke order me wapas rakho: `$in` kisi order ka vaada nahi karta. Path me ids hain, naam nahi, isliye naya naam bas ek chhota update hai.

**3. Andar ka sab padhna.** Wo paths maango jo is path se shuru hote hain. Aakhri slash zaroori hai: `/tv` se `/tv-remote` bhi shuru hota hai, `/tv/` se nahi. Regular expression me dot ka matlab koi bhi sign hai, isliye use escape karo.

**4. Move.** Pehle dekho: agar target ka path shelf ke path se shuru hota hai, to target uske andar hai. Phir pipeline wala ek `updateMany` har document ko nayi shuruaat deta hai aur uska apna baaki hissa rakhta hai:

```js
{ $concat: [newPath, { $substrCP: ["$path", oldPath.length, { $strLenCP: "$path" }] }] }
```

## Kaun-sa shape, kab?

| Shelf me kya rakha | Padhna | Move |
|---|---|---|
| sirf `parent` | har level ka ek chakkar, ya ek `$graphLookup`, jo database ke andar levels chalta hai | ek document |
| path, ya upar ki ids ki list | ek hi search, us par index ho to tez | shelf ke andar ka har document |

Shelves din bhar padhe jaate hain aur mahine me ek baar move hote hain, isliye path faayde ka hai. Jo tree har waqt move hota ho, usme sirf parent rakho. List `["phones", "redmi"]` path jitni hi achhi hai, aur usme na slash chahiye na escape.

**Kya abhi bhi khula hai:** `updateMany` documents ko ek ke baad ek badalta hai. Beech me crash, ya ek hi pal me do moves, aise paths chhod sakte hain jo aapas me mel nahi khaate. `parent` har shelf ka sahi rehta hai, isliye usse paths phir ban sakte hain; transaction ye gap band karta hai.

## Aam galtiyan

- **Sirf move hua shelf** naya path paata hai; andar ka sab purani jagah dikhata rehta hai.
- Ring ke liye **bas ek kadam neeche dekhna**, poora raasta nahi.
- **Path me naam**: tab har naya naam poori branch ko chhoota hai.

## Poora solution

[[code-tabs]]
