**Find why one donor sees another's page and one month shows another's events, and repair it; every other answer must stay as it is.** A donor rang the office:

> I signed in with my own pin, and the page said **"Good morning, Mr Kulkarni"**. I could read all his gifts, even his PAN!

Mr Jadhav, the clerk, adds: "The first donor each morning always sees the right page. And after I had looked at May, June showed me May's events. The app starts afresh every night."

**How the app should work**

- `/api/me/donations` and `/api/me/certificate/2025-26` (a tax year; `404` without a gift in it) belong to the signed-in donor, and carry `no-store` in `Cache-Control`. Without a sign-in: always `401`.
- `/api/menu` and `/api/events?month=2026-06` are the same for everybody. The old ledger is slow: the menu, and each month's events, are read from it once and not again, whoever asks, until a gift or an event is added. `GET /ops/readings` counts: `{"menu", "events", "gifts"}`.
- The clerk's program sends `POST /api/gifts` and `POST /api/events`. The next answer shows what is new.
- When the ledger is busy: `503`, and the next request tries again.

To try: `9822041001` pin `2714` (Mr Kulkarni), `9822041002` pin `6085` (Mrs Deshpande). Fixed files: `ledger.js` and its data (the old ledger, not ours) and the style sheet.
