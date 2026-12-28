The new site of Nadipur Today opens on 12 January. Until then a few testers may see it. Everyone else gets one page that says "coming soon".

**Write `proxy.ts`.** Every other file is ready and stays as it is.

- A tester has the cookie `preview` with the value `yes`. Any other value does not count.
- With this cookie every address works as usual.
- Without it, every address is redirected to `/coming-soon` with the status `307`: pages, `/api/stories`, and addresses that do not exist too.

These addresses are open to **everyone**, and the proxy must not redirect them:

| Address | Why |
|---|---|
| `/coming-soon` | The page that all the others see |
| everything under `/_next/` | The style sheets and scripts of the pages |
| `/logo.svg` | The logo in the masthead |
| `/api/health` | The hosting company asks here if the site is up |
| everything under `/invite/` | Testers get their cookie here. This route is ready |

Only these are open. `/stories/second-bridge-coming-soon` is a story like any other, although its address ends in `coming-soon`.

**Example:** a reader opens `/newsroom` and lands on `/coming-soon`, with its colours and its logo. A tester first opens `/invite/river-boat`, which sets the cookie and goes to the front page. After that `/newsroom` shows the newsroom.
