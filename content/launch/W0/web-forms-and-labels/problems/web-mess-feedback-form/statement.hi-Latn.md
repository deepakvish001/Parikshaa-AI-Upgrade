**`index.html` me form likho** taaki har koi use bhar sake, screen reader ya sirf keyboard se bhi. Styles tayyar hain.

`<form>` ke andar ye paanch cheezein isi order me rakho:

1. **Your name**: ek line ka text field, `name="student"`, `required`.
2. **Meal**: drop-down list (`<select>`), `name="meal"`, options `Breakfast`, `Lunch`, `Dinner`.
3. **How was the food?**: teen radio buttons, sab par `name="rating"`: `Good`, `Okay`, `Bad`. Ek hi chuna ja sakta hai. Unhe `<fieldset>` me rakho aur sawaal uske `<legend>` me likho.
4. **What should we change?**: lambe text ka field (`<textarea>`), `name="note"`, zyada se zyada 200 characters.
5. **Send feedback**: form bhejne wala button.

**Labels.** Har field ka asli label ho, bilkul upar ke bold shabdon me; har radio button ka label `Good`, `Okay` ya `Bad`. Label par click uske field tak pahunche. `placeholder` label nahi hota.

Shuru me kuch chuna ya bhara nahi hai, bas list pehla option dikhati hai. JavaScript ki zaroorat nahi.
