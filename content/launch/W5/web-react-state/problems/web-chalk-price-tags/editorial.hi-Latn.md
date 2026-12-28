## Idea

Field se nikalne ke paanch raaste hain, aur har ek ke do jawab hain: daam save hota hai kya, aur uske baad focus kahan hai? Do functions ye jawab rakhte hain, `save` aur `close`. Keys, blur aur Cancel bas inme se chunte hain.

## Kadam dar kadam

**1. Abhi wale daam se kholo.** `open` har baar dabane par `price` ko `text` me copy karta hai, isliye shaam ki kami ke baad bhi field sahi hai. Field aate hi `autoFocus` caret usme rakh deta hai.

**2. Save karo ya mana karo.**

```jsx
const next = Number(text);
if (!Number.isInteger(next) || next < 1 || next > 999) {
  setRefused(true);
  return;
}
if (next !== price) onSave(next);
close(withFocus);
```

**3. Focus wapas do.** Enter, Escape aur Cancel ke baad `takesFocus` true hai, aur button `autoFocus={takesFocus}` ke saath wapas aata hai. Tab ke baad wo false hai, isliye focus agle tag ke paas rehta hai.

**4. Cancel ko waqt par aane do.** Dabane par focus pehle field se hatta hai, click uske baad aata hai. `mousedown` par `preventDefault` focus ko field me rakhta hai. `tabIndex={-1}` se Tab use chhod deta hai: keyboard par ye kaam Escape karta hai.

## Aam galtiyan

- **Escape me `blur()`.** Field chhodna save karta hai. Handler ko ab bhi purana `text` dikhta hai, isliye `99` save ho jaata hai.
- **Cancel me sirf `onClick`.** Click aane se pehle blur daam save kar chuka hai.
- **Enter bina `preventDefault`.** Key abhi dabi hui hai aur focus button par aa gaya. Usi press ka baaki hissa use click karta hai, aur tag phir khul jaata hai.
- **Focus ka wapsi ka raasta nahi.** Field chala gaya, aur keyboard wali user apni jagah kho baithi.

## Poora solution

[[code-tabs]]
