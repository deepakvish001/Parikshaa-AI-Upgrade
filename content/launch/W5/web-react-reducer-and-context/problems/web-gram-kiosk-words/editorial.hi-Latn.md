## Idea

Poora state do chhoti values hain: language aur look. Baaki sab unhi se nikalta hai: words, `lang`, colours, kaunsa button daba hai. Isliye sirf ye do rakho, `Kiosk` me, aur har part unhe context se maange.

## Step by step

**1. Page ki settings.** `Kiosk` dono states rakhta hai aur unhe, unke setters ke saath, apne andar ki har cheez ko deta hai. Page ke around wale element ko `lang` aur `data-look` milta hai. Colours style sheet karti hai.

**2. Ek part doosri language me.** `OtherLanguage` around ki settings padhta hai aur unhe aage deta hai, bas ek ko badal kar:

```tsx
const around = useSettings();
const lang: Lang = around.lang === "en" ? "hi" : "en";
<SettingsContext value={{ ...around, lang }}>…</SettingsContext>
```

`...around` look ko waisa hi rakhta hai. Visitor ki screen ko doosra state nahi chahiye: uski language page ki language se nikalti hai. Uska apna `lang` screen reader ko batata hai ki yahan awaaz badalni hai.

**3. Word.** Teen chhote sawaal, ek ke baad ek:

```tsx
const word = words[lang][key] ?? words.en[key];
const text = typeof word === "string" ? word : n === 1 ? word.one : word.other;
return n === undefined ? text : text.replaceAll("{n}", String(n));
```

Pehle word dhoondho, uske baad hi uska form. Tab number wala missing word bhi English me sahi English form ke saath aata hai.

**4. Switches state dikhate hain.** `aria-pressed={one.lang === lang}` aur `checked={look === "night"}` settings se padhe jaate hain, isliye wo page se alag nahi ho sakte.

## Aam galtiyan

- **`OtherLanguage` me fixed look wala naya object.** Din me sab sahi dikhta hai. Raat me visitor ki screen ab bhi din kehti hai.
- **Page par `key={lang}` "taaki wo phir se draw ho".** React purana page phenk deta hai, aur kaagaz ki ginti bhi. Phir se draw karne ke liye context ki nayi value kaafi hai.
- **`replace("{n}", …)`** sirf pehla `{n}` badalta hai.
- **Doosre form ke liye `n > 1`.** English me 0 papers kehte hain.
- **Taiyaar words ko state me rakhna.** Phir do cheezein saath-saath sambhalni padti hain. Jo text language se nikalta hai, use draw karte waqt nikaalo.

## Poora solution

[[code-tabs]]
