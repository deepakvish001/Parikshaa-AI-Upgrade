**Panel `#panel` ke liye `script.js` likho**, jo lab me spill ke baad pehle steps dikhata hai. Top bar ka laal `Call the guard` button **har** pal chale, isliye modal `<dialog>` nahi. HTML, CSS, `guard.js` pakke.

**Khulna**

- `Spill here` click panel dikhaye (`hidden` hatao). `#where` me button ka `data-bench`, jaise `Bench 2`.
- Focus `Gloves are on` par.

**Khula ho tab**

- `#help` (guard button) pehle jaisa. Wahan click se panel band nahi.
- Panel ke bahar **baaki sab** (list, `Timetable`, `Lab rules`) dikhe aur `disabled` na ho, par click na le, focus na le, screen reader chhode. Aise element par focus karne ki koshish se focus wahin rahe. `Spill here` click se `#where` na badle.
- `Tab` gol: `Gloves are on`, `Windows are open`, `Close`, `Call the guard`, phir se. `Shift+Tab` ulta.

**Band**

- `Close` (`#close`) aur `Escape` band karein, `Escape` `Call the guard` par focus ho tab bhi.
- Focus kholne wale button par, poora page phir chale.

**Example.** `Close` se `Tab` `Call the guard` par. Wahan `Escape` panel band.
