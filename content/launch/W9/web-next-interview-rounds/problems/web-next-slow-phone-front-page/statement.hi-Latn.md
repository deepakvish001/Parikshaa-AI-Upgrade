Ek purane phone me Nadipur Today ka front page bahut der tak `Loading the front page…` kehta hai. Search engines aur bina scripts wale readers ko iske siwa kuch nahi dikhta. Poora page ek hi client component hai, `app/page.tsx`. Wo stories `/api/front` se tab laata hai jab page browser me pahunch chuka hota hai.

Ek doosri dikkat bhi hai. Story me us insaan ka phone number ho sakta hai jisne tip di. Paper ne promise kiya tha ki number kabhi nahi dikhega. Screen par koi number nahi hai, phir bhi jo dhoondhe use mil jaate hain.

**Front page ko server par laao, `app/page.tsx` se shuru karke, aur `app/api/front/route.ts` theek karo.** Files jod sakte ho, jaise `components/` me.

**Baad me kya sach hona chahiye**

- Server `/` ke liye jo HTML bhejta hai, usme saaton stories apne poore text ke saath hain. `Loading the front page…` usme nahi hai.
- Tip dene wale ka phone number kisi bhi roop me browser tak nahi pahunchta: na HTML me, na us data me jo React ko saath me milta hai, na kisi script me, na site ke kisi address se.
- `lib/stories.ts` aur `lib/set-text.tsx` newsroom ki files hain: ek ko numbers pata hain, doosri hamara bhaari typesetter hai. Dono me se koi browser me nahi chalni chahiye. Chali to page par mark lag jaata hai: `<html data-newsroom="open">`.
- Browser ke tab ka title `Front page | Nadipur Today` hai.
- `/api/front` village radio ko ab bhi jawab deta hai, status 200 aur wahi JSON: `{"stories": […]}`, sabse naya pehle, har ek me `id`, `title`, `ward`, `time`, `text`. Jahan tip hai, wahan `tip` me `credit` ab bhi hai. Sirf `phone` chala gaya.

**Page aaj jo karta hai, aur aage bhi karna hai**

- Har story ek `<article>` hai: title, ward aur time (`Ghat, 08:50`), text jaise `setText()` use banata hai, aur tip ho to `Tip: Harish, boatman`.
- **Ward** sirf us ward ki stories dikhata hai, ya `All wards`. Upar ki ginti saath badalti hai: `7 stories`, `1 story`, `No stories from Tekdi today`.
- **Normal text** aur **Large text** stories ka size badalte hain: large hone par unke box par `stories large` classes hoti hain. Dabaye hue button par `aria-pressed="true"` hota hai, doosre par `"false"`.
- Dono ek doosre ko nahi bigaadte: jo large text me padh raha hai aur doosra ward chunta hai, wo large text me hi padhta rehta hai. Dono me se koi page dobara load nahi karta.

Example: `/` par **Large text** dabao, phir Ghat chuno. `2 stories` hain, large text me: Ferry engine fails in midstream, River falls below the lower steps.
