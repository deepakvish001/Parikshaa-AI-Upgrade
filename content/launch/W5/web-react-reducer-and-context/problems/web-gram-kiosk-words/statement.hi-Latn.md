Gaon ke daftar ka kiosk English aur Hinglish bolta hai, aur uske do look hain: din aur raat. Parts `office.tsx` me taiyaar hain, par switches abhi kuch nahi karte. **`kiosk.tsx` aur `switches.tsx` likho.** Exported naam, classes aur labels wahi rakho; baaki files fixed hain.

- **Shuru me** page English me hai aur look din ka hai.
- **Switches.** Page ki language wale button par `aria-pressed="true"` hai, doosre par `"false"`. Raat me **Night look** par tick hai.
- **`Kiosk`** class `kiosk` wala element banata hai. Uska `lang` `en` ya `hi-Latn` hai, aur `data-look` `day` ya `night`.
- **`OtherLanguage`** me visitor ki screen hai: hamesha wo language jo page ki nahi hai, class `other` aur sahi `lang` wale element me. Look page wala hi hai.
- **`say(key, n)`** `words.ts` se text deta hai. Jo word nahi hai wo English se aata hai. Word ke do forms hon to `one` sirf 1 ke liye hai. Har `{n}` ki jagah number aata hai.
- Switch sirf words aur colours badalta hai: file ke kaagaz wahi rehte hain.

Type error ke saath Submit pass nahi hota.

**Example.** **Hinglish** dabao: heading `Gaon ka daftar` kehti hai, file `File me 1 kaagaz`, aur visitor ki screen `1 paper in the file`. **Pension form** English me hi rehta hai, kyunki use kisi ne Hinglish me likha nahi.
