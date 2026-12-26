# Design v5: sample mocks (26 Dec 2026)

Status: 3 ideas ke 5-5 page sample bane, **owner ke chunav ka intezaar**. Ideas: [IDEAS.md](IDEAS.md). Content aur niyam: [SPEC.md](SPEC.md).
Asli data: [DATA.md](DATA.md). Product (`packages/`) nahi badla.

| Idea | Folder | Computer | |
|---|---|---|---|
| 2 OMR Sheet | [omr/](omr/) | [screens/omr-computer.jpg](screens/omr-computer.jpg) | Light, dark, 390 aur 1440 |
| 4 Roll Call | [rollcall/](rollcall/) | [screens/rollcall-computer.jpg](screens/rollcall-computer.jpg) | same |
| 5 Fill in the Blank | [blank/](blank/) | [screens/blank-computer.jpg](screens/blank-computer.jpg) | same |

Phone: [screens/phone.jpg](screens/phone.jpg). Dark: [screens/dark.jpg](screens/dark.jpg).
Page: `landing`, `login` (`#signup`), `today`, `problem` (`?state=idle|wrong|accepted`), `admin`; `?theme=light|dark`. Browser me file kholo, build nahi chahiye.
Jaanch: `node tools/qa.mjs <folder>` (side scroll, 44 px, contrast, console error); screenshots `node tools/shots.mjs <folder> <out> 2`, phir `python3 tools/sheet.py <out ka parent>`.
Ideas 1 aur 3, aur alag Lesson page, abhi nahi bane. Fonts OFL hain, licence `fonts/` me.
