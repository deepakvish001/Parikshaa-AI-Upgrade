Handloom fair me buyers kapde saath rakhkar chunte hain. Site par bhi ye ho.

**Compare tray banao**, `components/compare-tray.tsx` aur `components/compare-button.tsx` me, aur dono ko `app/page.tsx` aur `app/layout.tsx` me lagao.

- Har kapde ko ek button milta hai, jaise `Compare Muga silk`, `aria-pressed` ke saath. Ek press use tray me rakhta hai, agla nikaal deta hai.
- Tray har page ke neeche hai: ek `<h2>` `Compare tray`, aur har kapde ka, chunne ke order me, ek `<li>` jisme naam, page jaisa hi price aur button `Remove Muga silk` ho. Khaali tray me `Nothing to compare yet` ho.
- Teen aate hain. Chautha press kuch nahi badalta, aur `role="status"` wali line `Only three cloths fit in the tray` kehti hai jab tak tray na badle.
- `Remove` focus ko agle kapde ke `Remove` button par le jaata hai, nahi to pichhle ke, nahi to heading par. `Clear tray` tray khaali karta hai; focus heading par jaata hai.
- `/metres` jaane aur wapas aane par tray ke kapde bane rehte hain.
- Jise koi dabata nahi, use script nahi chahiye: browser ko mili kisi script me `Woven by` nahi hota.
- Weaver ka `phone` browser tak kabhi nahi pahunchta. `lib/cloths.ts` me `import "server-only"` jodo: browser ka code use karega to build ruk jaayegi.

**Example.** Tray me Ilkal cotton, Kota doria aur Muga silk hon to `Remove Kota doria` focus ko `Remove Muga silk` par le jaata hai.

Classes: `compare-button`, `compare-tray`, `tray-list`, `tray-button`, `tray-note`.
