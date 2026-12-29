# Hire lanes (29 Dec 2026)

The owner said yes to everything left of Hire, built in several sessions at once. The coordinator is the session that owns
PR [#222](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/222), branch `deepakvish001/dreamy-hawking-mp87m2`. It joins every
lane, runs the whole check, and is the only one that touches that branch, `main`, `docs/PREP-TRACKER.md`, `docs/HANDOFF.md`,
`docs/HIRE-HANDOFF.md` and `docs/HIRE-V2.md`.

| Lane | Branch | What | Its files | Migrations |
|---|---|---|---|---|
| L1 | `claude/hire-l1-console` | H8a: Hiring in the console: jobs, job editor, pipeline, applicant's page | `packages/console/src/hire/` (shared kit, client and CSS too) | none |
| L2 | `claude/hire-l2-operator` | H8b: operator's hiring screens, then compare, job report, integrity, interviews, offers | `packages/console/src/operator-hire/`, then `packages/console/src/hire/` files named for each screen | none |
| L3 | `claude/hire-l3-candidate` | H9a: job page, careers page, sign in, apply, `/my`, profile and privacy | `packages/web/src/hire/` (shared kit, client and CSS too) | none |
| L4 | `claude/hire-l4-rooms` | H9b: the door to the test, AI interview, interview room, choosing a time, offer, joining | `packages/web/src/hire-rooms/` | none |
| L5 | `claude/hire-l5-proctoring` | Rows 194 and 192: strict proctoring and the phone camera in a company's test, the AI rule per question; then one sign-in for Learn and Jobs | `packages/api/src/hire-proctoring*`, what it must change in proctoring and candidates | 0133–0135 |
| L6 | `claude/hire-l6-video` | Rows 106 and 108: live video and recording behind an interface, with a fake until there is a LiveKit account; Safe Exam Browser | `packages/api/src/live-video*`, `seb*` | 0136–0138 |
| L7 | `claude/hire-l7-questions` | Row 116, H6: AI drafts of questions, approved by a person | `packages/api/src/question-drafts*` | 0139–0141 |

## Rules for every lane

1. Read `CLAUDE.md`, this file, `docs/HIRE-HANDOFF.md` §5 (what is built), `docs/HIRE-V2.md` §3, §6 and §10 (the decisions), and for a screen
   `docs/hire/mock-v1/README.md` with the mock's own source: the owner called the mock final. Match it: words, layout, colours, phone and
   desktop, light and dark. `docs/learn/DESIGN-SYSTEM.md` is the design source of truth; the console and web have no Tailwind.
2. Push only to your own branch, after every finished piece, small and often. No pull request, no push to `main` or to the coordinator's
   branch, no force-push, no deploy, no workflow run, no change to staging or production.
3. Never remove, skip or loosen a test or a size budget. Before each push: typecheck, and the tests of what you changed. For web or console:
   `npm run build:clients && npm run budget`. For an API route or schema: `npm run openapi`. The coordinator runs the whole check.
4. The repository is public: no key, no password, no detail of a security weakness in code comments, commits or notes. Content is our own.
5. Do not edit the coordinator's files. Write what you built, what is left and every decision to `docs/hire/lanes/<lane>.md`.
6. Shared files (`server.ts`, `assemble.ts`, `main.ts`, `harness.ts`, `openapi.ts`, `actions.ts`, `App.tsx`): add your lines, move nobody's.
7. When a piece is finished or you are stuck, message the coordinator's session. A decision that is the owner's goes through it.
