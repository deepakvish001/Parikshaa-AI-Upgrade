**Repair `settings.js`.** Patients choose their reminders in an app. One odd change let **every** patient open reception's list, and a wrong phone number of 40 characters made the server answer nobody. The other files are given.

`PATCH /settings` sends only what changes. Everything else stays, deep inside too:

```json
{"reminders": {"sms": false, "quiet": {"to": "06:30"}}}
```

**`changed(settings, changes)`** gives the new settings, or `null` to refuse. The server answers `200` with all settings, or `400`.

- A **group** (`{…}`, such as `reminders`; the whole body is one too) is merged key by key. It takes only a group.
- A **single setting** is replaced: by a text, a number, `false`, `true` or `null`, also by `0` and `""`. A list or a group is refused.
- Any key that is not in the patient's settings is refused.
- After a refusal, nothing at all has changed.
- No change ever reaches another person.

**`isPhone(text)`** gives `true` or `false`, at once for every text:

- Perhaps one `+` in front, then 10 to 13 digits.
- Between two digits there may be one space or one `-`. Nothing else.

**Example.** `{"phone": "90000 000 15", "colour": "red"}`: `400`, and the phone stays the old one.

`GET /settings` shows the settings. Only reception may open `GET /desk/today`. You may use `express`.
