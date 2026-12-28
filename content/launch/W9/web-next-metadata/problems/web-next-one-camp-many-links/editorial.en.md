## A title that knows the camp

`metadata` is a constant, the same for every address of the file. When the title depends on the data, export `generateMetadata` instead. It gets the same `params` as the page, a promise here too, and returns the same kind of object. A file has one of the two, never both.

## One read for two askers

Next.js calls `generateMetadata` and the page apart, and each needs the camp. A `fetch` is joined to one by Next.js itself. A read of our own is not. `cache(getCamp)` from React does it: the first call with a slug starts the read, and the second gets the same promise.

What matters is **how long** it remembers: for one request. The next visitor reads anew and sees a camp that was moved. A `Map` in the module also joins the two calls, but nobody ever empties it. It shows the old day until the server is started again.

`cache` compares the arguments, so give it the plain slug. An object made on the spot is a new one each time.

## The true address

`?from=poster` changes nothing on the page. `alternates.canonical` says which address counts, and search puts all the visits together there. A path is enough, because `metadataBase` in the layout puts the site in front.

[[code-tabs]]

## The camp that is not there

`generateMetadata` meets the missing camp too, and there `camp.town` would throw. Call `notFound()` in both.
