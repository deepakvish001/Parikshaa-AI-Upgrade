# Design v5: real data for the four screens

Collected on 26 Dec 2026 by reading the repo and the public staging pages. Nothing here is invented; doubts are marked.
Choices for the mocks: Today uses the Aarav test fixture (section 3), the workspace uses "Two poles and a rain sheet",
the lesson uses the two pointers dry run (7 frames), the landing uses the live copy. No company tag on a problem unless
the repo has one.

REAL DATA FOR THE FOUR-SCREEN HTML MOCK. Repo files at HEAD d15cc5424, plus read-only GETs to https://staging.parikshaa.org at 26 Dec 2026 04:21 UTC. "LIVE" = I saw it on staging. I did not check production.
I edited nothing. `git status` shows docs/PREP-TRACKER.md modified (row 165, Design v5), and that was not me. I ran some solutions in the scratchpad.
Abbreviation: L/ = /home/user/Parikshaa-AI-Upgrade/content/launch/

=== 1. LESSON (best pick) ===
File: L/S4/two-pointers/lesson/item.json + s01-why.md … s14-summary.md
LIVE: 200, est 30 min, unlocked, 8 quiz questions, 1 dry run of 7 frames.
Title: "Two pointers: O(n) with two fingers"
Slug two-pointers | 30 min | difficulty medium | track dsa-cp | module "Array techniques" (stage S4)
14 section headings, in order:
Why it matters: where it is used / Start with brute force O(n^2) / Opposite ends: a pair sum in a sorted array / Same direction: slow and fast (in place) / Pointers on two sequences / Triplets: fix one, move two / Proof: why no pair is skipped / When two pointers does not work / Worked examples (C++ and Java) / Dry run: step by step (visual) / C++ and Java: what differs / Common mistakes and misconceptions / How it shows up in interviews and contests / Summary and revision card

First two paragraphs, verbatim (s01-why.md):
P1: "Kabir is at a book fair in Kolkata. He has a gift voucher of 515 rupees. It works only if he buys exactly 2 books and uses all of it. The stall has 10 books, and the price list is sorted from low to high. Which 2 books should he pick?"
P2: "He could try every pair. That is 45 pairs for 10 books, but about 5 · 10^9 for 10^5 books."
P3 (useful): "There is a smarter way. Put one finger on the cheapest book and one on the costliest. Add the 2 prices. If the sum is too small, move the left finger right. If it is too big, move the right finger left. Each step rules out 1 book for good, so there are at most n - 1 steps."

Dry-run intro, verbatim (s10-dryrun.md): "Let us run opposite-end two pointers by hand. Ira wants 2 pen sets for her voucher of 21, in hundreds of rupees. The sorted prices are `2, 5, 7, 11, 14, 18, 23`, at indexes 0 to 6." Closing line: "Before you press play, cover the "move" column and fill it in yourself."

Dry-run code (C++, sections[9].code[0]):
```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    // Ira's stationery shop: 7 pen-set prices in hundreds of rupees, sorted; her voucher is 21
    vector<int> a = {2, 5, 7, 11, 14, 18, 23};
    int target = 21;
    int l = 0, r = (int)a.size() - 1;
    while (l < r) {
        int sum = a[l] + a[r];
        cout << "l=" << l << " r=" << r << " " << a[l] << "+" << a[r] << "=" << sum;
        if (sum == target) { cout << " = " << target << ": found\n"; break; }
        if (sum < target) { cout << " < " << target << ": l++\n"; l++; }
        else { cout << " > " << target << ": r--\n"; r--; }
    }
    if (l < r) cout << "pair: a[" << l << "]=" << a[l] << ", a[" << r << "]=" << a[r] << "\n";
    else cout << "no pair\n";
    return 0;
}
```
Shorter pseudocode if space is tight (s03-opposite.md):
```text
l = 0, r = n-1
while l < r:
    sum = a[l] + a[r]
    if sum == target: return (l, r)
    if sum < target: l = l + 1      # a[l] is too small for every partner
    else:            r = r - 1      # a[r] is too big for every partner
return "no pair"
```

Step data: hand-authored frames, not generated. Location: sections[9].visual, id "pair-sum-pen-sets", kind dry-run, schema parikshaa.visual/frames@1, drawn 520x240.
Layers:
- vars "variables"
- array a "a (pen-set prices, in hundreds of rupees; pale = ruled out)"
- array ptr "where l and r stand"
- output "printed"
cells = [2,5,7,11,14,18,23] in every frame.
Format below: step | l r a[l] a[r] sum move | active / muted / done | caption
start | 0 6 2 23 - - | -/-/- | 7 sorted prices at indexes 0 to 6, and a voucher of 21. l starts at the cheapest, r at the costliest.
check 1 | 0 6 2 23 25 r-- | 6/-/- | 2 + 23 = 25 is too big. 23 is too big even with the smallest price, so 23 is out: r moves left.
check 2 | 0 5 2 18 20 l++ | 0/[6]/- | 2 + 18 = 20 is too small. 18 is the biggest partner left for 2, so 2 is out: l moves right.
check 3 | 1 5 5 18 23 r-- | 5/[0,6]/- | 5 + 18 = 23 is too big. 18 is out: r moves left.
check 4 | 1 4 5 14 19 l++ | 1/[0,5,6]/- | 5 + 14 = 19 is too small. 5 is out: l moves right.
check 5 | 2 4 7 14 21 found | -/[0,1,5,6]/[2,4] | 7 + 14 = 21. Found: indexes 2 and 4.
done | 2 4 7 14 21 found | -/[0,1,5,6]/[2,4] | Done in 5 checks, not 21. 4 prices were ruled out, and 11 at index 3 was never needed.
Printed lines (one more per check, last one at "done"):
l=0 r=6 2+23=25 > 21: r--
l=0 r=5 2+18=20 < 21: l++
l=1 r=5 5+18=23 > 21: r--
l=1 r=4 5+14=19 < 21: l++
l=2 r=4 7+14=21 = 21: found
pair: a[2]=7, a[4]=14
CAUTION: these frames have no code-line number. If the mock lights a code line, that mapping is ours. My mapping, counting `#include` as line 1: start 8; checks 1 and 3 → 14 (r--); checks 2 and 4 → 13 (l++); check 5 → 12; done → 16.

Quiz 1 (real): "The sorted array is `1 4 6 9 13 15` and the target is 19. Which pair does opposite-end two pointers report, and after how many checks?"
Options: "4 + 15, after 2 checks" (correct) / "6 + 13, after 3 checks" / "4 + 15, after 5 checks" / "No pair"

RUNNER-UP: L/S4/binary-search-basics/lesson. Title "Binary search: find it by halving", 45 min, easy.
P1: "You have searched a sorted list many times without thinking about it. In a dictionary you do not read from page 1. You open it near the middle, see that "mango" comes after the words there, and throw away the first half. Then you do it again on the half that is left. A few opens later you are on the right page. That is **binary search**: look at the middle, and throw away the half that cannot hold the answer."
P2: "In `library-algorithms-and-utilities` you called `lower_bound` and `Arrays.binarySearch` and trusted them. This chapter opens the box. You will learn:" (a list follows)
Core code:
```cpp
int lo = 0, hi = (int)a.size() - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] == x) return mid;
    if (a[mid] < x) lo = mid + 1;
    else hi = mid - 1;
}
return -1;
```
Dry run "berth-search-steps" in sections[6]. 12 berths: 3 8 14 21 27 33 40 46 52 59 65 71. 9 frames, with real lo/hi/mid pointers in the data.
Search 46 (lo hi mid a[mid]): 0 11 5 33 → right | 6 11 8 52 → left | 6 7 6 40 → right | 7 7 7 46 → found at 7, 4 probes
Search 20: 0 11 5 33 → left | 0 4 2 14 → right | 3 4 3 21 → left | lo=3 hi=2 → empty, return -1

=== 2. PROBLEM FOR THE WORKSPACE ===
File: L/S4/two-pointers/problems/container-max-water/item.json. LIVE (200).
Title: "Two poles and a rain sheet" | Medium | level L2, rating 1300
Tags: two-pointers, arrays, greedy, opposite-ends, drop-the-limiting-end (plus extras)
Languages: C, C++, Java, Python, JavaScript
Limits: C++ and C 1 s, Java and JS 2 s, Python 3 s; 256 MB
Company tag: NONE. The live record has companies: [], and the live /companies list is empty. Do not draw one.

Statement (verbatim):
"Savita has a farm near Nashik. Along one edge of her field, `n` bamboo poles stand in a straight row, 1 metre apart. Pole `i` is `h[i]` metres tall. A pole of height 0 is a stump cut at the ground.

Before the monsoon she wants to catch rainwater. She picks 2 poles `l < r`. On each of them she hangs a plastic sheet from the top of the pole down to the ground, and she seals the ground between the 2 sheets. Seen from the side, this makes a tank `r - l` metres wide. The poles between `l` and `r` do not matter: the sheets hang only on poles `l` and `r`. Water rises until it reaches the top of the shorter sheet, so the side area of the water is `(r - l) · min(h[l], h[r])` square metres.

**Print the largest side area of water Savita can get with 1 pair of poles.**"
Input: "The first line has 1 integer `n`, the number of poles. The second line has `n` integers `h[1] h[2] ... h[n]`, the heights of the poles in order along the row."
Output: "Print 1 integer: the largest value of `(r - l) · min(h[l], h[r])` over all pairs `1 ≤ l < r ≤ n`. It can be 0."
Constraints: 2 ≤ n ≤ 2 · 10^5 ; 0 ≤ h[i] ≤ 10^9

Samples (3):
S1 "6 / 3 8 1 2 8 4" → 24. "Poles 2 and 5 are both 8 metres tall and 3 metres apart: 3 · 8 = 24. The widest pair, poles 1 and 6, gives only 5 · min(3, 4) = 15, because pole 1 is short."
S2 "4 / 0 9 9 0" → 9. "Poles 1 and 4 are stumps, so every pair that uses one of them holds 0. Poles 2 and 3 are 1 metre apart and 9 metres tall: 1 · 9 = 9."
S3 "4 / 1000000000 2 3 1000000000" → 3000000000. "The first and last poles are 10^9 metres tall and 3 metres apart: 3 · 10^9 = 3000000000. This is more than 2^31 - 1, so it needs a 64-bit type."

Tests: 47 hidden + 3 samples = 50. Hidden by group: minimal 3, boundary 3, edge 8, random_small 18, random_large 5, anti 7, output_edge 3. (Counted from test_plan: listed tests + generator args.)

Reference (solutions/reference.cpp; boilerplate trimmed):
```cpp
int l = 0, r = n - 1;   // the 2 fingers start at the first and the last pole
long long best = 0;
while (l < r) {
    long long area = (long long)(r - l) * min(h[l], h[r]);
    best = max(best, area);
    if (h[l] < h[r]) {
        l++;
    } else {
        r--;
    }
}
cout << best << '\n';
```
Before it: `int n; cin >> n; vector<long long> h(n); for (auto& x : h) cin >> x;`

Documented wrong solution (solutions/wrong-move-taller.py, expect WA). It moves the TALLER pole:
```python
import sys
data = sys.stdin.buffer.read().split()
n = int(data[0])
h = [int(x) for x in data[1:1 + n]]
l, r = 0, n - 1
best = 0
while l < r:
    best = max(best, (r - l) * min(h[l], h[r]))
    if h[l] > h[r]:
        l += 1
    else:
        r -= 1
print(best)
```
Documented why: "Moves the finger at the taller pole; the shorter pole keeps limiting every area it is in, so the better pairs that drop it are never tried."
I ran it against the reference on all 50 tests: 14 of 50 pass.
- Sample 1: got 15, expected 24 (fail)
- Sample 2: got 0, expected 9 (fail)
- Sample 3: pass
- Good hidden failure: "6 / 1 9 2 2 9 2" → got 5, expected 27
A real verdict line is therefore "Wrong answer · 14 of 50 tests". I computed that locally; the staging judge was not used, and I did not check whether its total counts the samples.

Other documented wrong ones: ends + neighbours (WA, 16 of 50; samples 2 and 3 pass, sample 1 gives 15), int overflow in Java (WA), all pairs (TLE).

3 real hints:
1. "Start with the widest pair: pole 1 and pole n. Any other pair is narrower. When can a narrower pair still win?"
2. "Look at the shorter of the 2 poles. Every pair that keeps it and is narrower is limited by the same height, so it can never beat the area you just measured. You can drop that pole for good."
3. "Put l = 1 and r = n. Measure (r - l) · min(h[l], h[r]), keep the best, then move the finger at the SHORTER pole inward (on a tie, either). Stop when l = r. Use 64-bit for the area: it reaches about 2 · 10^14."

This problem has a dry run in its content file (trace@1, generated by running the solution on sample 1). Poles (area): 1,6 (15) → 2,6 (16) → 2,5 (24) → 2,4 (4) → 2,3 (1); best stays 24. The live problem call listed visuals: [] while signed out, probably because it belongs to the locked editorial (not confirmed).

Similar (live): Rain on the school roof (medium), Two snacks on pocket money (easy), Two sacks for the mandi scale (easy), Two per boat at Dashashwamedh Ghat (easy).

COMPANY-STYLE ALTERNATIVE: L/COMPANIES/infosys/problems/two-parcel-bike-trip-pairs. "Two parcels for one bike trip", medium, 2 samples + 39 hidden. It sits in the Infosys-style mock module, but the manifest says none of these is the company's own problem. Label it only "Infosys-style mock", never "asked by Infosys". It is reserved, and COMPANIES problems are 0/152 in the live list.

=== 3. TODAY API ===
Schema: packages/api/src/prep-routes.ts:164 (homeView). Route: GET /practice/:site/home.
Fields:
name, today, streak, longestStreak, coins, checkin (1 on the day's first visit, else 0), dueCards, focusMinutesToday,
potd{day,slug,title,difficulty,solved,solvedThatDay}|null,
plan{track{slug,title}, startedAt, finishOn, deadline, sprint, sprints[{sprint,from,to,tasks,done}], today[task], moved}|null,
continue{slug,title,items,done,progress,next{kind,slug,title}|null}|null,
solved, frozenToday, todayKept, freezesLeft
task = {id, day, sprint, kind: learn|practice|revise|custom, quiz, title, estMinutes, done, movedFrom, link{kind,slug}|null, difficulty}

NOT in /home:
- Readiness → GET /practice/:site/companies/targets: targets[{slug,name,readiness{solved,of,percent}}]
- Coin history → GET …/coins: {balance, dailyCap, history[{rule,amount,at}]}
- Week strip → GET …/streak
- "Day N of M" → worked out in the page from startedAt and deadline
- Minutes left → summed in the page from the undone tasks

RICH EXAMPLE, a unit-test fixture, best for the mock (packages/web/src/learn/fake-api.tsx:55-98, 208):
Aarav Sharma | 2026-10-27 | streak 12 | longest 20 | coins 340 | checkin 1 | 6 cards due | focus 25 min | solved 41 | freezesLeft 1
Track "DSA for placements"; started 20 Sep, deadline 18 Dec, finishOn 16 Dec
Sprint 1: 30/30. Sprint 2 (26 Oct–1 Nov): 3/12. moved 1
Tasks:
1. "Stack: the LIFO idea" learn, 25 min, DONE
2. "Pair with target sum" practice, medium, 30 min
3. "Valid brackets" practice, easy, 35 min, moved from 26 Oct
4. "Revise: two pointers" revise, 15 min
5. "Update my resume" custom, 25 min
Problem of the day: "Koko eating bananas", medium. (That title is another platform's. Use one of ours, e.g. "Two poles and a rain sheet".)
Readiness: Infosys 31 of 50, 62%
Contest: "Weekly Round 13", 1 Nov 2026 8:00 pm IST, 3 problems
Latest submission on task 2: Wrong answer, 22 of 30

What the screen prints from it (Aaj.test.tsx, text.ts):
"Tuesday, 27 October · day 38 of 90"
"Good evening, Aarav. 4 things left, about 105 min."
"2 days ahead"
"Now · task 2 of 5" / "30 min" / "Wrong answer · 22 of 30 tests" / "Problem · Medium" / buttons "Resume", "Ask why it fails"
"Then" / "1 of 5 done" / "Heavy day? Make today lighter."
"This week" / "Ready for Infosys" / "31 of the 50 problems Infosys asked lately are solved."
"day streak" / "1 days off left" (real wording; freezes are called "days off")
"Coming up" / "6 revision cards due" / "Sprint 2 test"

SEEDED e2e LEARNER, thinner (packages/e2e/tests/learn-day.ts, asserted in learn-aaj.spec.ts):
Asserted: Asha; "DSA for placements"; "day 1 of 31"; 1 task done; next task "Stable sorting" (a quiz, wrong answer); problem of the day "Binary search"; Infosys readiness 33%; "Weekly Round 13" in 3 days at 8 pm IST for 90 min; "Sprint 1 test".
Derived by me from prep-plan.ts, not asserted: 2 tasks today (lesson 15 min done, problem 20 min left). Streak 1 per the seed's own comments. Coins: not checked.

Coin rules (LIVE config): check-in 1, easy 10, medium 15, hard 20, MCQ 2, problem of the day 5, lesson 5, quiz 20, module 100, track 1000, daily cap 300. Days off: 2 a month.
CAUTION: the live site has launch: true, so its Today is the COURSE's day (LearnToday.tsx: next lesson/problem, module chapters, stage progress). The plan-day screen above is AajBody, seen with ?learn_full=1. Problem of the day is off live.

=== 4. LANDING COPY, LIVE at https://staging.parikshaa.org/site/demo ===
(The plain root / serves the exam app.) Source of the words: packages/api/src/learn-public-defaults.ts. HTML: public-html.ts. Hero drawing: public-scene.ts.
Page title: "Learn C++ or Java from zero | Parikshaa Demo"
Nav: Sheets, Practice, Blog | Sign in | Start learning

HERO. Eyebrow: "Read, trace, write, check". H1: "Learn to code from zero, in C++ or Java"
Body: "Start with your first program. Read a short chapter, follow its dry run line by line, then write the code yourself and let the judge check it."
Buttons: Start learning, See the sheets
4 cards:
- Short chapters: "One idea at a time, from printing a line."
- Dry runs: "See each variable change, step by step."
- A real judge: "Your code runs on tests you cannot see."
- Revision: "Solved problems return on a later day."

HERO DRY RUN (highest.cpp; steps generated by sceneSteps()):
int marks[] = {42, 35, 48};
int top = marks[0];
for (int i = 1; i < 3; i++) {
  if (marks[i] > top)
    top = marks[i];
}
cout << top;
Steps (line, i, top, says): L2 – 42 "top starts at 42" | L4 1 42 "Is 35 more than 42? No" | L4 2 42 "Is 48 more than 42? Yes" | L5 2 48 "top is now 48" | L7 – 48 "Prints 48"
Footer of the scene: "Sample passed / Output 48 / Expected 48"

PROOF ("Learning here now", heading hidden visually): "87 problems solved". No learner count is shown.

FEATURES. "What you get in Learn". "Each part leads to the next: read an idea, trace it, then solve a problem on it."
- Chapters with dry runs: "C++ and Java from the first program: input and output, conditions, loops, then arrays, strings and more. A dry run shows what the code does at each line."
- Practice with a judge: "Write in the browser, run the sample tests, then submit. The judge runs your code on hidden tests and tells you the result."
- Sheets: "Lists of lessons and problems in an order you can follow, with your progress marked."
- Roadmap: "See which courses and sheets come first and what follows them."
- Revision: "Problems you solved come back as cards. Say how well you remembered, and that sets the day you see the card again."
- Contests: "Solve a set of problems against the clock. The rules, and any proctoring, are shown before you agree to start."
- Planner: "Tell it what you want to learn and how much time you have. It lays the work out day by day."

DEMO. "The question, your code and the result together". "Try the samples first. When they pass, submit to the hidden tests."
Problem "Total of the marks": "Read `n`, then `n` marks. Print their total."
Samples: 3 / 40 35 20 → 95 ; 2 / 18 7 → 25. "Your code, Java". "2 of 2 samples passed"

SHEETS. "Sheets to work through". "Pick one and go in order. Your progress stays with your account."
- DSA and CP sheet: "Every published lesson and problem of the course, module by module."
- Interview 75: "The 75 ideas interviews ask most, one problem each."
- Interview 150: "The full set: every topic of a coding interview, easy to hard."
- Coding interview patterns: "50 patterns, 931 problems: every way an interview asks each one."
- Interview in 30 days: "Two problems a day, in the order to revise before an interview."
- Every pattern once: "100 problems, 100 techniques: find what you have not met."
- Design round 30: "Caches, streams, iterators and games, built as classes."
- Programming skills: first 50: "Input, decisions, loops, functions and arrays for a first-time coder."
- Introduction to arrays and strings: "40 problems from a first loop to prefix sums and matrices."
- Introduction to recursion and backtracking: "40 problems from the first call to pruned search."
- Introduction to pandas: "15 problems: make, look at, change and join tables."
- Introduction to NumPy: "20 problems: arrays, masks, axes and broadcasting."
Button: All sheets

FREE. "Free now". "Everything open here costs nothing to use. Make an account to submit code and keep your progress."

NOTE. "Why we built this":
"We built Learn so that a beginner can go from a first program to harder problems in one place. First the idea in plain words. Then a dry run, so you can see what the code does. Then a problem, so you know whether you understood it.
We want the explanation to come before the test, and the practice to come right after the explanation.
Team Parikshaa"

FAQ. "Questions people ask first":
- Do I need to know programming first? "No. The first chapters start at printing a line and explain each word. If you know the basics, start at a later chapter."
- Which language should I pick? "The courses teach C++ and Java. Pick the one your college uses, or either one if you are free to choose: the ideas are the same in both."
- Do I have to install anything? "No. You write, run and submit code in the browser."
- What do others see of me? "Your notes are yours alone, and other learners see your code only if you share it. You are not on the leaderboard unless you join it, under a name you choose for it. A comment says “Learner”, or your username if you made your profile public."
- What do other people see in a contest? "A contest you register for shows the name you give when you register, with your score. A practice contest shows your username if your profile is public, and “Learner” if it is not."

CTA. "Write your first program today". "Open the first chapter and go at your own pace." Button: Start learning

Footer:
Learn: Courses, Sheets, Core CS, Roadmap
Practice: Problems, Aptitude, Companies, Contests
Features: Study plan, Revision, Achievements, Code editor
More: Blog, Help, Open Learn, I have an exam code

=== 5. LEARN MENU ===
File: packages/web/src/learn/screens.ts. 37 destinations in 6 groups. [on] = on in the live settings (24 of 37). The rest are off live.
Today: Today [on], My plan [on], Revision [on], Daily 10
Learn: Courses [on], Roadmaps [on], Core CS [on], Working with AI, Blog [on]
Practice: Practice [on], Study plans [on], DSA sheet [on], SQL, Aptitude [on], Problem of the day, Catch the AI, Contests [on]
Career: Companies [on], Interview experiences [on], Build, Mock interview, Pramaan, Profile [on], Jobs & resume
Extras (folds): Achievements [on], Code editor [on], Hall of fame, Plans, Refer a friend, Help [on]
My space (folds): My lists [on], Notes [on], Saved code [on], My reports [on], My posts [on], Community, Account [on]
Not in the side bar: Course, Stage tests, Lesson, Problem workspace, Editorial.
Phone tabs now: launch mode has Today, Courses, Sahayak; full mode has Today, Learn, Practice, Sahayak, More.

SUGGESTED GROUPING (mine; labels unchanged, all 37 placed once):
1. Today → Today, My plan, Revision, Daily 10, Problem of the day
2. Learn → Courses, Roadmaps, Core CS, Working with AI
3. Practice → Practice, Study plans, DSA sheet, SQL, Aptitude, Catch the AI, Code editor
4. Contests → single destination
5. Career → Companies, Interview experiences, Build, Mock interview, Pramaan, Jobs & resume
More → Me: Profile, Achievements, Account. My space: My lists, Notes, Saved code, My reports, My posts, Community. Parikshaa: Blog, Hall of fame, Plans, Refer a friend, Help
Sahayak is a panel button, not a page. On a phone: Today, Learn, Practice, Contests, More, with Career inside More.

=== 6. COUNTS ===
Method: walked L/ for item.json, grouped by its "schema" field. "Live" = slug present in GET /api/practice/demo/problems on staging.

MAIN COURSE (dsa-cp, S0–S13):
- 14 stages, 66 modules, 305 chapters. From docs/content/curriculum/dsa-cp.json, recounted. Only 296 chapter folders exist, because 9 chapters have no folder of their own (S8 7, S9 1, S10 1).
- 120 lessons written, S0–S5 only (5+19+21+23+29+23). S6–S13 show outlines with "Lesson coming soon". Live track: 66 modules, 120 lessons.
- 3,917 course problems, ALL live. By stage S0…S13: 32, 285, 313, 290, 446, 306, 308, 231, 135, 277, 462, 432, 100, 300.
- Plus 414 stage-test + 424 contest problems, held back from the public list on purpose. Total 4,755 in S0–S13.

OTHER TRACKS, all 1,698 live: C 120, C++ 160, Java 170, Python 150, JavaScript 180, SQL 220, Maths 170, NumPy 50, pandas 70, Concurrency 60, Shell 50, Classics 298.
Company-style mocks: 152 written, reserved, 0 in the live list.
MCQs: 1,620 written (Aptitude 800, Core CS 520, Code quiz 300); 0 in the live problem list. I did not check whether they are live elsewhere, so do not claim them as live.

TOTALS ON DISK: 6,385 coding + 220 SQL = 6,605 problems (easy 2,221, medium 2,180, hard 2,204), 1,620 MCQs, 120 lessons.
LIVE LIST: 6,702 entries = 5,861 code + 841 MCQ. 3,917 + 1,698 = 5,615 of the code entries match our files. The other 246 are probably lesson hands-on tasks, and the 841 match the handoff's lesson-quiz count (both inferred).
SAFE CLAIMS: "14 stages", "305 chapters planned, 120 lessons written", "3,917 course problems", "5,600+ coding and SQL problems". Do not say "305 lessons".
STALE: docs/LEARN-HANDOFF.md says some tracks were still importing on 25 Dec; all of them are live now.

=== NOT SURE / WATCH ===
- content/samples has no two-pointer or binary-search lesson (its lessons are OS, DBMS, CN, OOD, LLD).
- The product seeds and fixtures use "Pair with target sum", which is test data, not a published item. For one consistent story across the four screens, use the two-pointers lesson and "Two poles and a rain sheet".
- If the mock mixes Aarav's fixture numbers with real content titles, that combination is illustrative, not one real record.
