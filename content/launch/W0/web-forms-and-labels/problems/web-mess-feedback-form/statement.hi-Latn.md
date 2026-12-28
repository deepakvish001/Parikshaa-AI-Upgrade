Kaveri Hostel apna mess feedback web page par lena chahta hai. Styles taiyaar hain. **`index.html` me form likho** taaki ise har koi bhar sake, wo bhi jo screen reader ya sirf keyboard chalata hai.

`<form>` ke andar ye paanch cheezein isi order me rakho:

1. **Your name**: ek line ka text field, `name="student"`. Ye `required` hona chahiye.
2. **Meal**: ek drop-down list (`<select>`), `name="meal"`, jisme teen options hain: `Breakfast`, `Lunch`, `Dinner`.
3. **How was the food?**: teen radio buttons ka group, sab par `name="rating"`: `Good`, `Okay`, `Bad`. Ek baar me ek hi chuna ja sakta hai. Group ko `<fieldset>` me rakho, aur sawaal uske `<legend>` me likho.
4. **What should we change?**: lambe text ka field (`<textarea>`), `name="note"`, jo zyada se zyada 200 characters leta hai.
5. **Send feedback**: form bhejne wala button.

**Labels.** Har field ka asli label ho, bilkul upar ke bold shabdon me; har radio button ka label `Good`, `Okay` ya `Bad` ho. Label par click uske field tak pahunchna chahiye. `placeholder` label nahi hota.

Shuru me kuch chuna ya bhara hua nahi hai, bas list apna pehla option dikhati hai. JavaScript ki zaroorat nahi hai.
