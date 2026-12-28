The camps are planned in an office in Pune. Asking it is slow, so the site keeps the answers for 15 minutes: too short when nothing changes, too long when a camp is moved. From now on the office calls `POST /api/changed` after each change. Finish two files, so that this call makes the right answers new, and only those.

- **`lib/camps.ts`** has the kept functions of the home page and of a camp's page. Let their answers live as long as the profile `max` says, which is 30 days, so `/` answers with `s-maxage=2592000`. And give them names by which they can be found.
- **`app/api/changed/route.ts`** gets the camp's `slug`, and sometimes `"urgent": true`. Its answer stays as it is.

**An ordinary change**, `{"slug": "nashik"}`: nobody waits. The first visitor still gets the kept page, and the new one is fetched meanwhile. A moment later the camp's page and the list both show the new day.

**An urgent change**, `{"slug": "nashik", "urgent": true}`: already the next visitor sees the new day, on both pages.

In both cases the kept page of any **other** camp stays, and the office is not asked for it again. `/api/reads` shows how often it was asked.

**Example.** The office moves Nashik to `24 January` (`PUT /api/office/nashik`) and calls `/api/changed`. After two visits, `/` says `Nashik, 24 January`, and Alibag has cost no new question.
