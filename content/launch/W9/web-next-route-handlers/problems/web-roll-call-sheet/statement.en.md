Before a trek starts, its leader calls out the names. They want the list in a spreadsheet, or on paper. The links on the first page lead to `/api/treks/chandni-pass/roll`, but today that only shows JSON in the browser.

**Change `app/api/treks/[slug]/roll/route.ts`** so that it gives a CSV file to download. `rollOf(slug)` in `lib/roll.ts` is ready.

- The first line is `Name,Village,Note`. Then comes one line for each walker, in the order given. Lines end with `\n`.
- A value that holds a comma or a double quote `"` stands in double quotes, and each double quote inside it is written twice. All other values are written as they are, without quotes. An empty note is an empty value.
- The header `content-type` is `text/csv` with the charset `utf-8`.
- The header `content-disposition` tells the browser to keep the answer as a file, with the name of the trek: `chandni-pass-roll.csv`, `barfila-lake-roll.csv`.
- A trek without walkers has a sheet with the first line alone.
- For a trek that does not exist the answer is `404` with the JSON `{"error": "…"}`, and it is no file.

**Example**, two of the lines for Chandni Pass:

```
Zoë D'Souza,"Neelgaon, upper lane",own tent
Anand Kumar,Sarola,"known as ""Chhotu"""
```
