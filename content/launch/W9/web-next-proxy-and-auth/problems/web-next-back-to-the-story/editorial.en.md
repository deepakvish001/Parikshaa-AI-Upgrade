## An address inside an address

`next` is itself an address with `?` and `&` in it. Put in as it is, `/sign-in?next=/archive/ghat?year=1998&page=2` has two parameters: `next`, which stops before the `&`, and `page`. The reader comes back to page 1. `encodeURIComponent` turns the whole address into one value.

A page in Next.js gets `params` and `searchParams`, not its own address, so we put it together again. `URLSearchParams` does the writing.

## A link that borrows our name

The part after `next=` is written by whoever made the link. With `/sign-in?next=https://other.example` the reader sees our site, signs in on our site, and then stands on a copy of it that says "wrong password, try again". This is called an open redirect.

## Why a look at the first letters is not enough

`//other.example` starts with a slash, and for a browser it is another site. So people refuse `//`. But a browser reads `\` as `/`, and it throws tabs and line breaks away before it reads. `/\other.example` and a slash, a tab and a slash both end at the other site.

So let the same kind of reader decide: `URL.parse` with our site as the base. If the origin is still ours, take the path, the query and the part after `#`. One more look is needed: `/.//other.example` has our origin, but its cleaned path is `//other.example`.

[[code-tabs]]

## Two doors, one rule

The action is one way out of `/sign-in`, and the redirect for a reader who is signed in already is the other. The second one is easily forgotten, and it is the better target: it needs no typing at all. Both ask `placeToGo`.

At work many teams keep a short list of paths that may follow a sign-in. Libraries for signing in have such a setting; look at what it allows.
