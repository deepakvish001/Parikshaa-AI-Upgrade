**Repair the weavers' pages, such as `/weavers/savita-nandanwar`, by changing `app/weavers/[slug]/page.tsx`.** You may add files. Two things are wrong. Every read of the register costs money, and `getWeaver()` writes a log line like `register: read savita-nandanwar` for each visitor. And search engines list the empty page a wrong name gives, because it has status 200.

- `getPrintedGuide()` names the weavers of the printed guide. Their pages must be **ready before the first visitor comes**: opening one reads nothing from the register, not even the first time.
- Some weavers joined later and are not in the guide, like `/weavers/rina-basumatary`. Their pages must open too; here a read is fine.
- For a name not in the register the server answers with status 404. The page shows the heading `We do not know this weaver` and a link `See all weavers` to `/`.
- Other wrong addresses, like `/weevers`, keep their message: `This page does not exist`.

**Example.** `/weavers/imran-momin` shows `Imran Momin`, and the log stays empty. `/weavers/imran` answers 404.

The class `profile` draws the box.
