Gaon ke ek school ki Class 6 har subah baarish naapti hai. Poora hafta khuli lines me likha hai, aur ek number dhoondhne me aankhen bhatakti hain. **`index.html` me "This week" ke neeche ki chhah lines ko ek `<table>` bana do.** Styles taiyaar hain.

Niyam:

- Page par ek `<table>` hai jisme chhah rows, `<tr>`, hain. Unka order wahi hai jo lines ka tha.
- Pehli row me teen header cells, `<th>`, hain: `Day`, `Rain (mm)` aur `Sky`.
- Baaki paanch rows me har row ek din hai, `Monday` se `Friday` tak. Usme teen saade cells, `<td>`, hain: din, baarish, aasmaan.
- Har cell me sirf apna shabd ya number hai. Beech ke dash hat jaate hain.
- Sookhe din baarish wale cell me `0` likha hai. Use khaali mat chhodo: khaali cell ka matlab ye bhi ho sakta hai ki kisi ne dekha hi nahi.
- Table ban jaaye to purani chhah `<p>` lines hata do. Heading aur baaki page waisa hi rehta hai.

Example: line `Monday - 12 - Cloudy` teen cells wali ek row banti hai: `Monday`, phir `12`, phir `Cloudy`. Page par `12` ab seedha `Rain (mm)` ke neeche khada hai.
