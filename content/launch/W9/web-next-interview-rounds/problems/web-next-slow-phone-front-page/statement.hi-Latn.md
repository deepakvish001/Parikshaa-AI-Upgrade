**Front page ko server par laao, `app/page.tsx` se shuru karke, aur `app/api/front/route.ts` theek karo.** Files jod sakte ho, jaise `components/` me. Abhi poora page ek client component hai jo stories `/api/front` se browser me laata hai, isliye purane phones, search engines aur bina scripts wale readers ko sirf `Loading the front page…` dikhta hai. Aur story me tip dene wale ka phone number ho sakta hai; screen par nahi hai, par jo dhoondhe use mil jaata hai.

**Baad me kya sach hona chahiye**

- Server `/` ke liye jo HTML bhejta hai, usme saaton stories poore text ke saath hain. `Loading the front page…` usme nahi hai.
- Tipster ka phone number kisi bhi roop me browser tak nahi pahunchta: na HTML me, na us data me jo React ko saath me milta hai, na kisi script me, na site ke kisi address se.
- `lib/stories.ts` aur `lib/set-text.tsx` newsroom ki files hain: ek ko numbers pata hain, doosri bhaari typesetter hai. Dono me se koi browser me nahi chalni chahiye. Chali to page par mark lagta hai: `<html data-newsroom="open">`.
- Browser tab ka title `Front page | Nadipur Today` hai.
- `/api/front` village radio ko ab bhi jawab deta hai, status 200 aur wahi JSON: `{"stories": […]}`, sabse naya pehle, har ek me `id`, `title`, `ward`, `time`, `text`. Jahan tip hai, wahan `tip` me `credit` ab bhi hai. Sirf `phone` chala gaya.

**Page aaj jo karta hai, aur aage bhi karna hai**

- Har story ek `<article>` hai: title, ward aur time (`Ghat, 08:50`), text jaise `setText()` use banata hai, aur tip ho to `Tip: Harish, boatman`.
- **Ward** sirf us ward ki stories dikhata hai, ya `All wards`. Upar ki ginti saath badalti hai: `7 stories`, `1 story`, `No stories from Tekdi today`.
- **Normal text** aur **Large text** stories ka size badalte hain: large hone par unke box par `stories large` classes hoti hain. Dabaye hue button par `aria-pressed="true"`, doosre par `"false"`.
- Dono ek doosre ko nahi bigaadte: large text me padhne wala doosra ward chune to large text me hi rehta hai. Dono me se koi page dobara load nahi karta.

Example: `/` par **Large text** dabao, phir Ghat chuno. `2 stories` hain, large text me: Ferry engine fails in midstream, River falls below the lower steps.
