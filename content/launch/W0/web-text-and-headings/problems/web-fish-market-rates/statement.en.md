**In `index.html`, make the page show exactly this:**

- Under the title: `Fresh&not frozen`
- `Pomfret <fresh today>` and `₹900`
- `Prawns <peeled>` and `₹640`
- `Surmai <cut in slices>` and `₹760`
- `Crab & squid` and `₹480`

Now the page shows only `Prawns`, because the browser reads `<peeled>` as a tag it does not know. To **show** such a sign, write its code, from `&` to `;`:

- `&lt;` shows `<`, and `&gt;` shows `>`
- `&amp;` shows `&`. A bare `&` can start a code by mistake: that is why the line under the title is broken.
- `&#8377;` shows `₹`. You may also type the sign itself.

Every price stays inside its `<strong>`, with no `Rs` and no space in it. Write **every** `&` of these texts as a code, also one that looks fine now. Leave the title and the last line.

Example. To show `Tea & toast <hot>`, the file says:

```html
<p>Tea &amp; toast &lt;hot&gt;</p>
```
