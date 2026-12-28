Mele me chhe stalls par baithkar kuch banaya ja sakta hai. Page `stalls.ts` ke data se har stall ka ek tile banata hai. **`tile.ts` me function `tile` poora karo.** Baaki files fixed hain.

Tile ek `li` hai jiski class `tile` hai. Uske andar, isi kram me:

1. Picture: ek `img` jisme file `picture` hai, aur `alt` me `pictureText`.
2. Naam, jo `place` ka link hai. Wo waisa hi dikhta hai jaisa likha hai, usme koi bhi nishaan ho.
3. Ek `p` jisme khaali seats hain: `5 seats left`, `1 seat left`, ya 0 hone par `Full`.
4. Ek button `Book a seat`. Click `book` ko call karta hai, jo ek seat leta hai aur tiles phir se banata hai. 0 seats bachi hon to button disabled hai.

**Types sahi baithne chahiye.** Jo file milti hai usme type errors hain: ek property galat kism ke element par hai, aur ek text ko number mil raha hai. Jab tak error hai, Submit pass nahi hota. Unhe chup mat karao: `any` nahi, `as` nahi, `@ts-` comment nahi.

**Example.** **Saturday** ko pehla tile `Clay lamps` hai, `#place-1` ka link, `5 seats left` ke saath. Uske button par ek click ke baad wo kehta hai `4 seats left`. `Block printing` kehta hai `Full`, aur uska button disabled hai.
