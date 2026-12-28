At the handloom fair, buyers lay cloths side by side before they choose. The site should offer this too.

**Build the compare tray** in `components/compare-tray.tsx` and `components/compare-button.tsx`, and use both in `app/page.tsx` and `app/layout.tsx`.

- Each cloth gets a button like `Compare Muga silk`, with `aria-pressed`. A press puts it into the tray, the next takes it out.
- The tray stands under every page: an `<h2>` `Compare tray`, and for each cloth, in the order of choosing, an `<li>` with name, price as on the page and button `Remove Muga silk`. Empty, it says `Nothing to compare yet`.
- Three fit. A fourth press changes nothing; a line with `role="status"` says `Only three cloths fit in the tray` until the tray changes.
- `Remove` moves the focus to the `Remove` button of the next cloth, else of the one before, else to the heading. `Clear tray` empties the tray; the focus goes to the heading.
- The tray keeps its cloths on the way to `/metres` and back.
- What nobody presses needs no script: no script the browser gets holds `Woven by`.
- A weaver's `phone` never reaches the browser. Add `import "server-only"` to `lib/cloths.ts`: the build then stops if browser code uses it.

**Example.** With Ilkal cotton, Kota doria and Muga silk in the tray, `Remove Kota doria` puts the focus on `Remove Muga silk`.

Classes: `compare-button`, `compare-tray`, `tray-list`, `tray-button`, `tray-note`.
