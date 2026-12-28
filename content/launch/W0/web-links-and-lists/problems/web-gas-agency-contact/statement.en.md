On a phone nobody wants to copy a number or scroll a long page. Make this gas agency's page do it with one tap. The `href` of an `<a>` can hold more than a page:

- **A call:** `tel:` and the number with the country code, no spaces or dashes: `<a href="tel:+910000011111">+91 00000 11111</a>`. The words people read may have spaces.
- **An email:** `mailto:` and the address: `<a href="mailto:asha@example.com">asha@example.com</a>`.
- **A place on this page:** give the place a name with the attribute `id`, then link to that name with a `#` before it:

```html
<a href="#sweets">Sweets</a>

<section id="sweets">…</section>
```

**In `index.html`:**

- `+91 00000 45210` stands on the page **two times**. Make both a link that calls `+910000045210`.
- `complaints@example.com` becomes a link that writes to this address.
- Give each `<section>` its own `id`: `rates` for Refill rates, `new-connection` for New connection, `complaints` for Complaints.
- The three words at the top, `Refill rates`, `New connection` and `Complaints`, become links to these places.

Small and capital letters count in an `id`. An `id` may be on the page only once. All the words stay as they are.

Example: a tap on `Complaints` moves the page down to that part, and it gets an orange frame.
