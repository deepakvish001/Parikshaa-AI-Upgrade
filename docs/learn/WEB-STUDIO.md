# Code Studio, part one: web problems (28 Dec 2026)

What was built from [CODE-STUDIO.md](CODE-STUDIO.md) sections 1, 2, 3.2, 4 and 6, and how it holds together.

## Content type and API

- **Content type** `web-problem` (`parikshaa.content/web-problem@1`): schema `docs/content/schema/web-problem.schema.json`, how to write one
  [../content/WEB-PROBLEM.md](../content/WEB-PROBLEM.md). Rules in `content-rules.ts` (`web`, `webVersions`, `webCheck`), gates in `content-gates.ts` (`web`:
  the reference passes every check, the starter and each wrong answer fail one, on the web judge), publishing in `content-publish.ts` (`web`).
- **As stored:** a `practice_problems` row, `question.kind = code`, `language = web`; `starters.web` is a `WebSetup` as JSON, each test's `input` a check
  as JSON. The reference reaches a learner only in the editorial, behind its lock; the wrong answers stay in `content_items`.
- **Submit** (`practice.ts`): the answer is `{files: {path: text}}` as JSON. The API puts the read-only files back (`submittedFiles`), then sends the judge
  every check; it stops only for time (`WEB_SUBMIT_STOP`). A hidden check comes back as its verdict alone. Run on the server is refused (422): the browser does it.
- **Drafts:** `GET` and `PUT /practice/:site/problems/:problem/draft`, table `learn_code_drafts` (migration 0121), one a learner and problem, the last save counts.
  In the learner's download, and gone when the account is erased. It takes any code problem's source, so the DSA workspace can use it later.
- **Switch:** `features.webStudio` in Learn settings, **off** until staff turn it on (console → Learn settings → Features). Row-level security holds it (the
  policy `practice_problems_web_switch`): while it is off no query in a learner's scope reads a web problem, so lists, search, home, progress and the page
  itself say nothing of one (404). The kept lists move with it at once: their stamp counts the rows the scope may read.
- **Counts:** a web problem is in no `bySubject` count and in none of the public headline numbers ("N problems").
- **Import:** folders `W0`-`W3` of `content/launch`, one track `web` whose four modules every folder's manifest names. Stage names `W0 W1 …` are taken by
  `content-import-vm.sh`. `gates: produce` needs no judge.
