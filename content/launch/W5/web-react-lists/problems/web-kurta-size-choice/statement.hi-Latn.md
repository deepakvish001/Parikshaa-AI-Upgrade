Ghar wale shaadi ke liye kurte order karte hain. Sabke liye wahi ek part hai, `SizeChoice`, par page use do tareekon se chalata hai. Abhi wo hamesha apni marzi karta hai: Elder brother ke liye `42` dabao to wo mark hoti hai, jabki dukaan me hai nahi. **`size-choice.jsx` badlo** taaki dono tareeke chalein. Baaki files fixed hain.

Part ko `label`, `sizes`, `onChange` aur in do me se ek milta hai:

- **`defaultValue`**: shuru me mark ki hui size. Uske baad part khud sambhalta hai aur dabayi hui size mark karta hai.
- **`value`**: faisla page ka hai. Part hamesha `value` wali size mark karta hai. Dabana sirf poochhna hai; page mana kare to purani size mark rehti hai.

**Dono tareekon me** har press `onChange` ko dabayi hui size ke saath call karta hai.

- `0` bhi ek size hai.
- `value` `null` ho sakti hai: faisla tab bhi page ka hai, aur koi size mark nahi hoti. Sirf `undefined` matlab `value` di nahi gayi.
- Har size button rehti hai, text me uska number. Mark ki hui par `aria-pressed` `true` hai, baaki par `false`.

**Example.** Elder brother ke liye `42` dabao: message kehta hai `Size 42 is finished. Nothing changed.` aur `40` mark rehti hai. `36` dabao, phir **Same size for both**: Younger brother ki bhi `36` ho jaati hai.
