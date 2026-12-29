**In `index.html`, make the phone number, the email address and the three top words into links.** The `href` of an `<a>` can hold more than a page:

- **A call:** `tel:` and the number with country code, no spaces or dashes: `<a href="tel:+910000011111">+91 00000 11111</a>`. The visible words may have spaces.
- **An email:** `mailto:` and the address: `<a href="mailto:asha@example.com">asha@example.com</a>`.
- **A place on this page:** name the place with `id`, then link to that name with a `#` before it:

```html
<a href="#sweets">Sweets</a>

<section id="sweets">…</section>
```

What to do:

- `+91 00000 45210` stands **two times**. Make both a link that calls `+910000045210`.
- `complaints@example.com` becomes a link that writes to this address.
- Give each `<section>` its own `id`: `rates` for Refill rates, `new-connection` for New connection, `complaints` for Complaints.
- The words at the top, `Refill rates`, `New connection` and `Complaints`, become links to these places.

Small and capital letters count in an `id`, and an `id` appears only once. All words stay.

Example: a tap on `Complaints` moves the page to that part, which gets an orange frame.
