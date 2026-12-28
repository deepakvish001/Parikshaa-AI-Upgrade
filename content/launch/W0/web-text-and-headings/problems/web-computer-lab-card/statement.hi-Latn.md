Ye card school ki computer lab me taanga hai. Naye students ko pata nahi chalta ki kaunsi key hai aur kaunsa aam shabd, aur program ek hi line me chipak gaya hai.

Aap jaante ho ki HTML line break aur kai spaces ko ek space bana deta hai. Yahan teen tag kaam aate hain:

- `<kbd>`: key jo aap **dabate** ho. Ek key ka ek tag.
- `<code>`: sentence ke andar computer ke liye chhota tukda: command, file ka naam, program ka ek shabd.
- `<pre>`: aisa block jo **har space aur har line break** waisa hi rakhta hai jaisa file me hai.

**`index.html` me teen kaam karo:**

1. Har key par `<kbd>` lagao: `Ctrl`, `N`, `S`, `C` aur `Enter`, jitni baar aaye. `+` bahar rehta hai.
2. Sentences me `print`, `bus.py` aur `python bus.py` par `<code>` lagao.
3. `<p class="program">` ko `<pre class="program">` me badlo, closing tag bhi. Andar ki paanch lines ko mat chhedo, aur koi `<br>` mat jodo: wo pehle se sahi hain.

Saare shabd waise hi rehte hain.

Example, doosre card se:

```html
<p>Press <kbd>Alt</kbd> + <kbd>F4</kbd> to close <code>notes.txt</code>.</p>
<pre>
if rain:
    take_umbrella()
</pre>
```
