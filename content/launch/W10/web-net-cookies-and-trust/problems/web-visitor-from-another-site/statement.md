Meena is logged in at her bank, so her browser holds the bank's cookies. In another tab she opens a coupon site, and that page quietly sends a request to the bank. Should the bank's cookies go along? A cookie can say so itself, with an attribute called `SameSite`.

**One site or two?** Look at the address the request comes **from** and the one it goes **to**. They are the same site if both the scheme (`http` or `https`) and the **site name** are equal. The port does not matter.

You get a list of **endings**, such as `example` and `co.example`, under which anybody can get a name of their own. The site name of a host is found like this:

- An ending fits a host if the host is that ending, or ends with a dot and that ending. So `co.example` fits `my.co.example` but not `taco.example`.
- Take the **longest** ending that fits. If none fits, take the last part of the host (behind its last dot).
- The site name is that ending with one more part in front: `a.b.co.example` belongs to `b.co.example`.
- If the host is the ending itself, there is no part in front. Then the host itself is its site name.

If `from` is `-`, Meena typed the address herself. That counts as the same site.

**Which cookies go?** All cookies here belong to the host that is asked. Each has a `SameSite` value and is **secure** or not.

- A secure cookie goes only to an `https` address.
- `None` that is not secure is refused by the browser: it never goes.
- To the same site, all other cookies go.
- To another site, `Strict` never goes. `None` goes. `Lax` goes only if the request is a `move` **and** its method is `GET`, `HEAD`, `OPTIONS` or `TRACE`. A `move` changes the address in the browser's bar, like a click on a link; a `part` is loaded inside the page, like an image.
- A `SameSite` value is read without case. A missing one (`-`) or any other word counts as `Lax`. (Browsers differ on this; Chrome does it. We leave out its short exception for fresh cookies.)

**Write `cookiesSent(endings, cookies, request)`.** `endings` is a `Set` of texts, `cookies` an array of `{name, sameSite, secure}` and `request` is `{method, kind, from, to}`. Return an array with the names of the cookies that go, in the given order.

The program around your function reads the input, calls it for every request and prints.
