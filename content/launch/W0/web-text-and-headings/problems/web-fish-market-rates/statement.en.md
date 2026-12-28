Meena put her father's fish board online. She typed `Prawns <peeled>`, but the page shows only `Prawns`. For the browser, `<peeled>` is a tag. It knows no such tag, so it shows nothing.

To **show** such a sign, write its code. A code starts with `&` and ends with `;`

- `&lt;` shows `<` (less than), and `&gt;` shows `>` (greater than)
- `&amp;` shows `&`. A bare `&` can start a code by mistake: that is why the line under the title is broken.
- `&#8377;` shows `₹`. If your keyboard has `₹`, you may type the sign itself.

**In `index.html`, make the page show exactly this:**

- Under the title: `Fresh&not frozen`
- `Pomfret <fresh today>` and `₹900`
- `Prawns <peeled>` and `₹640`
- `Surmai <cut in slices>` and `₹760`
- `Crab & squid` and `₹480`

Every price stays inside its `<strong>`, with no `Rs` and no space in it. Write **every** `&` of these texts as a code, also the one that looks fine now. Leave the title and the last line as they are.

Example. The page should show `Tea & toast <hot>`, so the file says:

```html
<p>Tea &amp; toast &lt;hot&gt;</p>
```
