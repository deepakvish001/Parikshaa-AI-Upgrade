You join Nadipur Today, and three complaints are waiting. Nobody has looked into the code yet.

**Farida, news desk:** "At ten past nine I put up a notice on the page News desk: no water in Tekdi from 2 to 4. It is in my list there. It is not on the front page. I loaded that page again, I tried another computer, I waited until lunch. I expect it there for the next person who opens the page."

**Sanjay, a reader:** "I chose my ward, Ghat, on the front page. Next day it was still on Ghat, and I like that. But since then the page flickers when I open it, and my nephew saw a red error in the browser's console. On my first visit there was none. I expect the page to open quietly, on my ward."

**Lata, who reads the Town board on the radio:** "The page takes more than half a second, every time. I called the town office. Each of their answers needs 150 ms, and they can work on ten questions of ours at once. So I expect the page after about 150 ms. The boards of the wards feel slow too."

**Find the causes and mend them** in the open files under `app/` and `components/`.

**Rules of the site**, which hold after your change too:

- `/` shows all notices, the newest first. After the desk puts up or takes down a notice, the next visitor sees it right.
- `/` is opened 40,000 times a day. A visit to `/` reads the store of notices only if a notice was put up or taken down since the visit before.
- The HTML that the server sends for `/` holds every notice, for readers whose browser runs no scripts.
- **Your ward** on `/` is remembered in this browser, for any ward and for `All wards`. A ward without notices says `No notices for Tekdi`.
- `/town` asks the town office four questions and `/town/ghat` asks three. They are asked anew at each visit, and none is asked twice for one page.

`GET /api/reads` tells what happened since the server started. After a start and one visit to `/town`, it should answer:

`{"noticeReads": 0, "asked": 4, "mostAtOnce": 4}`

`noticeReads` counts reads of the store of notices, `asked` the questions to the town office. `mostAtOnce` is the most questions the office worked on at the same moment. After a start and one visit to `/town/ghat`, `asked` and `mostAtOnce` should be 3.
