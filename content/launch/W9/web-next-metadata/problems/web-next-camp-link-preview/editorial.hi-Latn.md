## Card

Chat apps page ko chalate nahi. Wo uski HTML padhte hain aur `og:` tags dhoondhte hain. Metadata ka `openGraph` unhe banata hai. `/camps/nashik` jaise path ka doosri machine par koi matlab nahi, isliye root layout ka `metadataBase` har path ke aage site laga deta hai. Uske bina Next.js apna ek address le leta hai, yahan `http://localhost:3000`.

Metadata field dar field rakha jaata hai, aur `openGraph` **ek** field hai. Jis page ka apna ho wo layout wale se kuch nahi leta: jo `siteName` sirf wahan likha tha wo gaya.

## Search ke liye data

JSON-LD machine ko tay shabdon me wahi batata hai jo insaan page par dekhta hai. Ye bas script tag me likha text hai jise browser nahi chalata. React uske quotes ko escape kar deta, isliye wo `dangerouslySetInnerHTML` se jaata hai. Is prop ka naam hi chetavni hai, aur wajah ye hai:

`JSON.stringify` sahi JSON banata hai, sahi HTML nahi. Browser script ko pehle `</script>` par khatam kar deta hai, quotes ke beech bhi. Ek host ke naam me theek yahi hai, aur naam ka baaki hissa page par HTML bankar aa jaata hai. Wo ek script bhi ho sakta tha.

`&lt;` jaise entities se madad nahi milti: script ke andar unhe `<` koi nahi padhta. JSON ka apna tareeka hai: `\u003c` JSON padhne wale ke liye `<` hai, aur HTML padhne wale ke liye kuch bhi nahi.

[[code-tabs]]

## Asli duniya me

Zyadatar chat apps sirf `.png` aur `.jpg` dikhate hain, lagbhag 1200 by 630. Next.js aisi picture code se bhi bana sakta hai, `opengraph-image.tsx` naam ki file me.
