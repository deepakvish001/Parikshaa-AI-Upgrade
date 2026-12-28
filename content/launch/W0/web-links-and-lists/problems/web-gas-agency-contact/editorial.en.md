## The idea

The first word of an address tells the browser **who should handle it**. `tel:` goes to the phone, `mailto:` goes to the mail app. An address that starts with `#` stays on this page and looks for an element with that `id`.

## Step by step

**1. The number.** People read it in groups, a phone wants it in one piece. So the two are written apart:

```html
<a href="tel:+910000045210">+91 00000 45210</a>
```

`+91` is the country code. With it the call also works from outside India.

**2. The email.** The same pattern with `mailto:`. A tap opens a new mail with the address filled in.

**3. The places.** This takes two halves. The section gets a name, the link asks for it:

```html
<a href="#rates">Refill rates</a>

<section id="rates">…</section>
```

The `#` is written only in the link. The orange frame comes from `style.css`: a stylesheet can see which place was just asked for.

## Common mistakes

- **Spaces or no `+91` in `tel:`.** Some phones will still guess right, others will not.
- **`#` in the `id`.** `id="#rates"` is a name that begins with `#`, so the link does not find it.
- **`Complaints` and `complaints`.** For an `id` these are two names. The link looks right, but a tap does nothing. Keep all of them in small letters.
- **The `id` on the link.** Then the page jumps to the link itself, where you already are.
- **Only the first number is a link.** The person with a complaint is at the bottom of the page. Search the file for every place where the number stands.

## The whole solution

[[code-tabs]]
