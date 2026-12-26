# Sample mocks: five pages, the same content in every direction

Static HTML, one folder per direction: `landing.html`, `login.html`, `today.html`, `problem.html`, `admin.html`, sharing
`style.css` and `app.js`. Plain HTML, CSS and JS: no framework, no CDN, no network. Fonts from `../fonts/`, logo from
`../logo.svg` (never recolour it, the word next to it is `parikshaa`). UI text in English only. Direction ideas and their
rules: [IDEAS.md](IDEAS.md). More real data: [DATA.md](DATA.md).

## Content (use these words and numbers; invent no others)

**Menu:** Today, Learn, Practice, Contests, More. Search on every screen. Pages link to each other.

**landing** (two sections). Nav: Sheets, Practice, Blog, Sign in, Start learning. H1 "Learn to code from zero, in C++ or
Java". Body "Start with your first program. Read a short chapter, follow its dry run line by line, then write the code
yourself and let the judge check it." Buttons "Start learning" (login.html#signup), "See the sheets". The hero shows a dry run that
moves by itself once, then waits with a Replay button: Ira's sorted pen-set prices `2 5 7 11 14 18 23`, voucher 21. Steps (l, r, sum, verdict):
(0,6) 2+23=25 too big, r moves left; (0,5) 2+18=20 too small, l moves right; (1,5) 5+18=23 too big; (1,4) 5+14=19 too
small; (2,4) 7+14=21 found. "Done in 5 checks, not 21."
Section 2 "What you get in Learn": "Each part leads to the next: read an idea, trace it, then solve a problem on it."
Chapters with dry runs / Practice with a judge / Revision, sentences from DATA.md section 4. Do not make three identical cards.

**login** (sign in, and sign up at `#signup`; a clear switch between them). Sign in: "Your plan is waiting." "Sign in to
pick up where you left off." Continue with Google, or with your email, Email, Password, Sign in, Forgot password?, "New here?
Make an account". Sign up: "Make your account." "Under a minute, then six questions and your plan." Your name, Email,
Password ("12 characters or more. A short sentence is easy to remember."), Make my account, "Have an account? Sign in".
Error to show on empty submit: a plain line under each field. Points: "A plan for every evening", "A judge that shows why", "Free: every lesson, problem and editorial".

**today** (student dashboard). Aarav, Tuesday 27 October, day 38 of 90, track "DSA for placements", finishing 16 Dec for a
deadline of 18 Dec: 2 days ahead. 5 tasks today, 1 done, 4 left, about 105 min:
1 "Stack: the LIFO idea" lesson 25 min DONE; 2 "Two poles and a rain sheet" problem Medium 30 min, NOW, last try: wrong
answer on sample 1; 3 "Valid brackets" problem Easy 35 min; 4 "Revise: two pointers" revision 15 min; 5 "Update my
resume" own task 25 min. Streak 12 days, longest 20, 1 day off left this month; one task today keeps it. 340 coins; an accepted Medium gives 15. 6 revision
cards due. Next contest "Weekly Round 13", Sun 1 Nov, 8:00 pm, 3 problems. Must answer in 3 seconds: what now, how far, what do I get.
Finishing a task (a control on the NOW task, e.g. "Mark done" in a menu) plays the small response of the direction.

**problem** (workspace, focus screen: no main menu, a Back link). "Two poles and a rain sheet", Medium, two pointers.
Statement, input, output, constraints and samples 1 and 2 from DATA.md section 2. Code pane: Python by default, holding the documented wrong solution
(moves the taller pole). Run, Submit. States by query and by the buttons: `?state=idle`, `?state=wrong` (Wrong answer on
sample 1. Input 6 / 3 8 1 2 8 4. Your output 15. Expected 24. The tests after it were not run), `?state=accepted` (50 of 50
tests passed, +15 coins, "Comes back for revision on a later day"). Submitting replays the verdict once in at most 700 ms. The code is a real `<textarea>` or a
contenteditable-free highlighted view; it stays readable next to the verdict. On the phone: tabs Problem / Code, Run and Submit at the bottom.

**admin** (console home for Learn staff). Signed in: Ravi, owner. Menu: Home, Content, Learners, Contests, More. Must answer:
what is waiting for me, what is live, what is missing. A visible "Sample data" note next to the queue numbers.
Waiting for you (sample): 3 problem reports, 2 comments held, 1 publish approval; each a row with an action (Review, Open, Approve).
Live now (real): 120 lessons, 3,917 course problems, 305 chapters in 14 stages. Course coverage by stage, real, as
`stage: lessons / problems`: S0 5/32, S1 19/285, S2 21/313, S3 23/290, S4 29/446, S5 23/306, S6 0/308, S7 0/231, S8 0/135,
S9 0/277, S10 0/462, S11 0/432, S12 0/100, S13 0/300. The message of the page: "S6 to S13 have problems but no lessons yet."
Actions: New lesson, New problem, Bulk upload. The coverage is one picture in the direction's own illustration style, not a stock bar chart in a box.

## Rules

- Widths 390 and 1440, no sideways scroll at either. Light and dark: `?theme=dark|light` sets `data-theme` on `<html>`; without it, follow the system.
- Text contrast 4.5:1, touch targets 44 px on the phone, visible focus, hover and pressed states, `prefers-reduced-motion` gives still pictures.
- Easy, Medium, Hard = one, two, three marks plus the word. No state by colour alone.
- Motion 120 to 280 ms, transform and opacity only. Nothing moves while typing.
- Avoid: glow, glass, decorative gradients, a small capital label above headings, everything in bordered boxes, rows of identical cards, emoji, pastel cards, a tree side bar, a right rail, dark grey with orange, invented numbers or reviews.
- CSS + JS of one direction under 30 KB gzipped, fonts under 90 KB.
- Check with `node ../tools/shots.mjs <folder>` and `node ../tools/qa.mjs <folder>` from the direction's folder; look at the pictures yourself.
