A hostel mess keeps one menu in several forms: a page for the browser, plain text for a small screen, a picture for the notice board, data for an app. Each form has a **media type** such as `text/html`: a type, a `/`, a subtype. Whoever asks can say in the `Accept` header which forms they like, and how much.

The header is a list of **ranges**, separated by commas. A range is

- `type/subtype`, which matches exactly this media type,
- `type/*`, which matches every media type with this type, or
- `*/*`, which matches all.

After a range there may be `;q=` and a weight from `0` to `1` with at most 3 digits after the point. Without it the weight is `1`. One space may stand before or after each comma and each `;`. Letters are compared without case everywhere, so `TEXT/HTML;Q=0.5` is a fine range.

For each form of the server:

1. Of all ranges that match it, only the **most exact** one counts: `type/subtype` before `type/*` before `*/*`. The place in the header does not matter, nor does the size of the weight.
2. The weight of that range is the weight of the form. With weight `0`, or when no range matches, the form is **not acceptable**.

The server sends the acceptable form with the largest weight. If several share it, it takes the one that comes first in **its own** list. If no form is acceptable, the answer here is `406`. If the header is empty, everything is welcome and the server sends its first form.

Real media types can also carry details such as `;charset=utf-8`, and a real server may send some form instead of a `406`. Here neither happens.

**Write `chooseForm(accept, forms)`.** `accept` is the header's value, `forms` the server's list of media types in its order. Return the chosen media type exactly as it stands in `forms`, or the string `"406"`.
