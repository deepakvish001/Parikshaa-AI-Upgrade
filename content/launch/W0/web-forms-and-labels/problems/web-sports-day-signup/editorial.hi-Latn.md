## Idea

Kaunsa box lagega, ye sawaal se tay hota hai. "Kaunsa **ek**?" ke liye radio button hai: naya chuna to purana hat gaya. "**Kaun-kaunse**?" ke liye checkbox hai: har box ki apni alag haan ya na hoti hai, baaki boxes ko usse koi matlab nahi.

## Kadam-kadam

**1. Type badlo, aur har box ko value do.** Paanchon ka `name="event"` ek hi hai, kyunki wo ek hi sawaal ka jawab hain. Unme fark value se pata chalta hai:

```html
<label class="lane"><input type="checkbox" name="event" value="long-jump"> Long jump</label>
<label class="lane"><input type="checkbox" name="event" value="kho-kho"> Kho-kho</label>
```

Do par tick ho to form `event=long-jump&event=kho-kho` bhejta hai. Bina tick wala box kuch bhi nahi bhejta. Tick ho par value na ho, to sirf `event=on` jaata hai, aur teacher ko pata nahi chalta ki kaunsa event hai.

**2. Ek par shuru se tick rakho.** Rassi wale box par `checked` likho:

```html
<input type="checkbox" name="event" value="tug-of-war" checked>
```

Bas ye ek shabd kaafi hai. Ye sirf shuruaat tay karta hai; bachcha tick hata sakta hai.

**3. Group ko naam do.** Sawaal paanchon boxes ka hai, isliye wo `<fieldset>` ke `<legend>` me jaata hai. Koi group me aata hai to zyadatar screen reader ise bolte hain: "Choose your events, 100 m race, checkbox".

**4. Parents ki haan ko bahar rakho.** Wo ek alag sawaal ka jawab hai. Uska apna `name` hai, aur wo `<fieldset>` ke baad aata hai:

```html
<label class="promise"><input type="checkbox" name="consent" value="yes"> My parents have said yes</label>
```

Group ke andar hota to wo chhatha event lagta.

## Aam galtiyan

- **`checked="false"`.** Isse box par tick lag jaata hai! Aise attribute me sirf ek baat dekhi jaati hai: wo likha hai ya nahi. Tick nahi chahiye to ye shabd likho hi mat.
- **"Jitne chaho chuno" ke liye radio button.** Doosra chunte hi pehla hat jaata hai.
- **Value na dena.** Page poora lagta hai, par office ko `on`, `on`, `on` milta hai.
- **Sawaal bold paragraph me.** Tab boxes ke naam to hote hain, par group ka koi naam nahi hota.

## Poora solution

[[code-tabs]]
