**Find the causes of three complaints and mend them**, in the open files under `app/` and `components/`.

**Farida, news desk:** "I put up a notice on the page News desk: no water in Tekdi from 2 to 4. It is in my list there, but not on the front page, even after reloading, on another computer and much later. I expect it there for the next person who opens the page."

**Sanjay, a reader:** "I chose my ward, Ghat, on the front page, and next day it was still Ghat. But since then the page flickers when I open it, and there is a red error in the browser's console. On my first visit there was none. I expect the page to open quietly, on my ward."

**Lata, who reads the Town board on the radio:** "The page takes more than half a second, every time. Each answer of the town office needs 150 ms, and it can work on ten questions of ours at once. So I expect the page after about 150 ms. The ward boards feel slow too."

**Rules of the site**, which still hold after your change:

- `/` shows all notices, newest first. After the desk puts up or takes down a notice, the next visitor sees it right.
- `/` is opened 40,000 times a day. A visit to `/` reads the store of notices only if a notice was put up or taken down since the previous visit.
- The HTML the server sends for `/` holds every notice, for readers without scripts.
- **Your ward** on `/` is remembered in this browser, for any ward and for `All wards`. A ward without notices says `No notices for Tekdi`.
- `/town` asks the town office four questions and `/town/ghat` three. They are asked anew at each visit, and none twice for one page.

`GET /api/reads` tells what happened since the server started. After a start and one visit to `/town` it should answer:

`{"noticeReads": 0, "asked": 4, "mostAtOnce": 4}`

`noticeReads` counts reads of the notice store, `asked` the questions to the town office, and `mostAtOnce` the most questions it worked on at the same moment. After a start and one visit to `/town/ghat`, `asked` and `mostAtOnce` should be 3.
