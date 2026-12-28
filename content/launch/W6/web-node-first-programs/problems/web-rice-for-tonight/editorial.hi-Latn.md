## Idea

Page ko input fields aur clicks se milta hai. Program ko input **uske naam ke baad likhe words** se milta hai. Phir ek hi file har shaam kaam karti hai, aur number badalne ke liye kisi ko code nahi kholna padta.

`process.argv` ki do baatein yahan sab tay karti hain. Tumhare words place 2 se shuru hote hain. Aur har word text hai, kyunki terminal sirf text jaanta hai.

## Ek-ek kadam

**1. Sirf apne words lo.** `slice(2)` Node aur file ke path ko chhod deta hai. Baaki seedhe naamon me ja sakte hain:

```js
const [students, guests = "0"] = process.argv.slice(2);
```

`guests = "0"` us case ki value hai jab us place par kuch na ho. Ye tabhi lagti hai jab word gaayab ho, word ho to kabhi nahi.

**2. Numbers banao.** JavaScript me `+` ke do matlab hain. Do numbers ke beech wo jodta hai, par ek taraf bhi text ho to wo chipka deta hai. `"84" + "12"` ka jawab `"8412"` hai. Isliye `Number(students) + Number(guests)` likho.

**3. Multiply karo aur print karo.** 150 g wali 96 plates matlab 14400 g.

## Aam galtiyan

- **Text ko jodna.** Plates 8412 aa jaati hain. Ye galti achhe se chhupti hai, kyunki `*` text ko khud number bana deta hai: `"84" * 150` sahi hai, sirf `+` galat hota hai.
- **Places galat ginna.** Place 0 Node hai aur place 1 tumhari file. Path koi number nahi hai, isliye jawab `NaN` aata hai.
- **Gaayab word ko bhool jaana.** `Number(undefined)` `NaN` hota hai, yaani "number nahi". Ek `NaN` jis jod me jaaye use bigaad deta hai, isliye dono lines galat ho jaati hain.
- **`if (!students)` se jaanchna.** Number banne ke baad 0 ko false maana jaata hai. Tab 0 students wali shaam aisi lagti hai jaise kisi ne number diya hi nahi.

Kaam par ye words roz milte hain: `git commit`, `npm install`. Aise har tool ki shuruaat wahi hai jo tumne yahan ki, apne words ki list padhna.

## Poora solution

[[code-tabs]]
