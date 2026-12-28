Each weaver at the handloom fair has a page, such as `/weavers/savita-nandanwar`. The pages open, but two things are wrong.

First, the fair pays for every read of the register. `getWeaver()` writes a line like `register: read savita-nandanwar` to the server's log, and there is a new line for each visitor. Second, a wrong name in the address gives an empty page, and search engines list it because the server answers with status 200.

**Repair the weavers' pages.** Change `app/weavers/[slug]/page.tsx`. You may add files.

- `getPrintedGuide()` names the weavers of the printed guide. Their pages must be **ready before the first visitor comes**: opening one reads nothing from the register, not even the first time.
- Some weavers joined later and are not in the guide, like `/weavers/rina-basumatary`. Their pages must open too. Here a read is fine.
- For a name that is not in the register the server answers with status 404. The page shows the heading `We do not know this weaver` and a link `See all weavers` to `/`.
- Other wrong addresses, like `/weevers`, keep the message they have: `This page does not exist`.

**Example.** `/weavers/imran-momin` shows `Imran Momin`, and the log stays empty. `/weavers/imran` answers 404.

The class `profile` draws the box.
