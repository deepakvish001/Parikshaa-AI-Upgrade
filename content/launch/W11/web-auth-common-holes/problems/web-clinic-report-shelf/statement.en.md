The clinic keeps lab reports on a shelf: the folder `reports/`, one folder for each patient. Patients keep their own letters there too. Asha (`p1`) may read all that is in `reports/p1`, and nothing else. But the server believes every name it is given. **Repair `reports.js`**; the other files are given.

`GET /reports/file?name=<name>` gives one file. The name counts from the folder of the patient who asks, and may hold folders: `scans/x-ray..final.txt`. `server.js` already finds out who asks and puts the patient into `req.patient`.

**A file of this patient:** `200`, the content of the file, and two headers:

- `X-Content-Type-Options: nosniff`
- `Content-Disposition` with `attachment`, so that the browser saves the file and does not open it.

Every name of a real file works: with spaces, in Hindi, with a `%` or with two dots inside.

**Anything else:** `404` and always the same body:

```json
{"error": "No such report"}
```

That holds for a file that is not there, a folder, a missing name, a name sent twice, a name no file can have, and every name that leads out of the patient's folder.

**Example.** Asha asks for `../staff-notes.txt`. This file exists, but in `reports/`, not in `reports/p1`: `404`. She asks for `blood.txt`: `200`.

`folderOf(id)` in `shelf.js` gives the whole path of a patient's folder. You may use `express`.
