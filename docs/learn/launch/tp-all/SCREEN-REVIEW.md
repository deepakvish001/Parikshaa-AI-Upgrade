# Screens of PR 165: what four reviewers saw (24 Dec 2026)


## changed (55 images)

I compared all 55 changed images with their old baselines, using a pixel diff plus side-by-side sheets; full-page views of some were small sheets, with crops where the diff or a doubt pointed. Nothing is broken enough to block the PR.

Changes with an expected cause:
- Longer side bar and phone sheet (Core CS, Blog)
- "Quiz" label on Today and My plan
- Coins 116 to 8 on the old home and store
- Arrows on dropdown fields (Practice, SQL, Notes)
- Three more console Content tabs; they fit on one line at 1440
- "Take today off" gone from the old home

Changes not on the expected list, which look intended but should be confirmed:
- The streak flame and number now show in the top bar on Aptitude, Lists, Notes, Editorial, Revision and My plan. It shows 0 for learners with no streak.
- The breadcrumb "Mine" is now "My space".
- The ... menu has new Account and Help entries.
- The side bar's logo and search rows are taller; they were squeezed before.
- Lesson contents counts dropped (2 of 5 to 1 of 2, Graphs 1/1 to 0/0) because quizzes no longer count.

Caused or made worse by this PR: the lone CAREER heading at the bottom of the side bar, "Quiz" beside "0 of 1 tests", the 0/0 module on the lesson page, the Quiz label missing from the sheet and lesson contents, and the console phone tab strip.

Already in the old baselines, so now is a good time to fix them before the new baselines lock them in: the green square on ticked phone plan tasks, the finished task listed twice in My plan, "Problem · · 20 min" on the sheet, and 2 / 5 versus 1 / 2 for the same sheet.

I saw no wrong theme colours, no missing icons, no Hindi or Hinglish platform text, and nothing copied from the reference site. The Hinglish headings in learn-editorial-1440-light-hg are lesson content. Solid magenta blocks are the test's date masks.

1. **should-fix** · learn-lists-1440-dark/light, learn-notes-1440-dark/light; also every other learn-*-1440 image
   - The two new Learn entries (Core CS, Blog) and the taller logo and search rows push the side bar past the fold. At 1440x900 the last visible thing is a lone 'CAREER' heading sitting on the footer line. Before, Companies, Interview experiences and Build showed under it. On My lists and Notes no side bar item is highlighted, because the current item is below the fold and nothing scrolls to it. That was already so before, but more is hidden now. There is no fade or other sign that the list scrolls, so the heading reads as an empty group.
   - Fix: packages/web/src/learn/LearnApp.tsx (side bar, .ln-side-nav): on route change, scroll the aria-current item into view with block 'nearest' inside the nav. In learn.css add a bottom fade while more is below. Consider a slightly smaller row or group gap at heights up to 900 px, or folding a group by default.

2. **polish** · learn-roadmap-1100-dark
   - In the narrow icon bar, the Contests icon is now sliced to a sliver just above the footer line and all of Career is hidden. The old image cut an icon there too, but one group lower.
   - Fix: The same .ln-side-nav fade and scroll-to-current fix in packages/web/src/learn/learn.css and LearnApp.tsx covers this.

3. **should-fix** · learn-aaj-1440-dark/light, learn-aaj-390-dark/light, learn-menu-1440-dark/light, learn-menu-390-dark/light
   - The task is now labelled 'Quiz', but the red badge beside it still says 'Wrong answer · 0 of 1 tests'. A one-answer quiz has no tests, so the two contradict each other on the main card.
   - Fix: packages/web/src/learn/Aaj.tsx, Now(): when task.quiz === true, show only the status word ('Wrong answer') and leave out the '{passed} of {total} tests' part.

4. **should-fix** · learn-lesson-1440-dark, learn-lesson-1440-light, learn-dsa-sheet-1440-dark, learn-dsa-sheet-1440-light
   - The lesson contents changed from '2 of 5 done' to '1 of 2 done', and 'Graphs' from 1/1 to 0/0. This was not in the expected causes, but it follows from the rule that quizzes do not count (countsToward in courses.ts). The result misleads: a module whose only item is a solved quiz reads 0/0 with an empty bar. On the lesson page 'Searching' shows 0/1 above two items, and its header says 'item 1 of 2'. The sheet page shows the same 0 / 0, unchanged from its old baseline.
   - Fix: Where a module's total is 0, hide the count and the meter, or show 'Quiz' or 'Done' from the item status. Change the lesson contents and packages/web/src/learn/LearnSheet.tsx (section.total === 0).

5. **should-fix** · learn-dsa-sheet-1440-dark, learn-dsa-sheet-1440-light, learn-problems-1440-dark, learn-problems-1440-light, prep-home-1440-dark, prep-home-1440-light, prep-home-390-light
   - The same sheet has different totals on different pages. 'DSA for placements' is 2 / 5 on the Practice page tile and on the old home, but 1 / 2 done on its own page. That page also says '5 lessons and problems' and has filters 'To do 3' and 'Done 2'. These numbers were already in the old baselines, but the lesson page now joins the 1 / 2 side.
   - Fix: Use one counting rule. Make the Sheets tile in packages/web/src/learn/LearnProblems.tsx (x.done / x.items, about line 483) count as countsToward does, or count quizzes everywhere. On the sheet page, say what the total leaves out (for example '2 lessons, 3 quizzes').

6. **should-fix** · learn-dsa-sheet-1440-dark, learn-dsa-sheet-1440-light, learn-lesson-1440-dark, learn-lesson-1440-light, learn-plan-1440-dark, learn-plan-1440-light
   - The new 'Quiz' label reached Today and My plan but not the sheet or lesson contents. 'Stable sorting' is 'Quiz' in the plan, but the DSA sheet calls it 'Problem' with a code icon and a 'Solve the problem' button. 'Binary search' in the lesson contents also has a code icon.
   - Fix: packages/web/src/learn/LearnSheet.tsx lines 726, 734, 739 and 959: when the item is a problem and !isCodeProblem(item), use the 'Quiz' label, a quiz icon and an 'Answer the quiz' button. Do the same in the lesson contents and in course-parts.tsx line 231.

7. **should-fix** · learn-dsa-sheet-1440-dark, learn-dsa-sheet-1440-light
   - The 'Up next' card reads 'Problem · · 20 min', with an empty slot between two dots. The item has a tier but the sheet has no name for it. Same in the old baseline.
   - Fix: packages/web/src/learn/LearnSheet.tsx line 735: add the ' · ' only when levelOf.get(next.tier)?.label exists, not whenever next.tier is not null.

8. **should-fix** · learn-plan-390-dark, learn-plan-390-light
   - On phone a ticked task shows a solid 40x40 green square that spills over the card's left edge and touches the task title. Unticked boxes are a normal 18 px. Same in the old baseline.
   - Fix: packages/web/src/learn/learn-plan.css: .lp-tick[aria-pressed="true"] (line 554) is more specific than the phone rule at line 712 that makes the 40 px target transparent. In that media block, also set .lp-tick[aria-pressed="true"] (and its hover/active form) to a transparent background and border, and put the green on ::before.

9. **should-fix** · learn-plan-1440-dark, learn-plan-1440-light (learn-plan-390-* shares the code)
   - Today's column lists the finished 'Stable sorting, 15m' lesson twice, both ticked. The same page says '1 / 5 Tasks done' and Today says '1 of 2 done'. Same in the old baseline.
   - Fix: packages/web/src/learn/LearnPlan.tsx, sevenDays(): it joins plan.completed, plan.today and plan.upcoming, and a task finished today appears to be in both of the first two. Remove repeats by task.id before filtering by day.

10. **polish** · console-catalog-390-light, console-content-390-light
   - The Content tab strip now has 10 tabs. On phone it scrolls with a hidden scroll bar and no hint. In the Catalog image it ends neatly after 'Plan templates', so 'Aptitude and quizzes' and 'Landing and blog' look as if they do not exist. At 1440 the strip fits on one line with little room left, so it will also scroll at narrower laptop widths.
   - Fix: packages/console/src/styles.css, .tabs (about line 1757, scrollbar-width: none): add a fade at whichever edge has more tabs.


## engage (83 images)

I looked at all 83 images in the group, on light/dark sheets, with doubtful areas enlarged. There is no must-fix fault. I saw no Hinglish in platform text, no missing icons, and nothing named after the reference site. The structure follows TP2-PLAN sections 11 and 12 and TUF-STUDY-DEC sections 2 and 13, with our own words, drawings and streak ladder.

Fix these in this PR:
1. On a phone the rewards path puts a padlock beside a stop already reached.
2. The leaderboard table breaks a short name onto two lines at 390 px.
3. The learner's own like count looks like a dead button.
4. Some new baselines hide what they should check: the console's top bar covers headings, and Learn's bottom bar covers the Claim button.

Of the 47 console images, 8 are new. 32 match their baselines exactly and 7 (Catalog, Content, New item) show only small differences, with nothing wrong visible in them. Three console faults at 390 px were there before this PR: the exams list overflows, the results chart draws its cut-off line over the wrong band, and the email banner's button hangs out.

1. **should-fix** · learn-rewards-390-light.png, learn-rewards-390-dark.png
   - The path's marks point at the wrong stop on a phone. Each tick or lock belongs to the link to the next stop, but it is drawn beside the lower part of the current card. So the reached stop 'Twelve' has a padlock next to it, and '45 days' has no mark. The line starts part-way down the first card and stops part-way down the last.
   - Fix: packages/brand/src/engage.css, block '@media (width < 60rem)': draw the mark in the 16 px gap between two cards, or make it the stop's own mark at its badge's height. For the second, MilestonePath in packages/brand/src/engage.tsx has to choose the glyph from stop.reached, not stops[i+1].reached.

2. **should-fix** · learn-leaderboard-390-light.png, learn-leaderboard-390-dark.png
   - The four desktop columns are kept at 390 px. The short name 'Night Owl' breaks onto two lines, with the 'You' tag floating away from it. A longer name will break further. TP2-PLAN 11.2 asks for rank and name on one line with points and days under it.
   - Fix: packages/web/src/learn/learn-social.css has no narrow layout for .lb-table. Add a container rule under about 480 px that makes each row a grid (rank and name, then points and days), or folds the Days column under the name.

3. **should-fix** · learn-discussion-1440-light.png, learn-discussion-1440-dark.png
   - On the learner's own post, '1 like' is drawn as a filled, faded grey button beside plain Reply and More. It looks pressed or broken, when it is only a count.
   - Fix: packages/brand/src/base.css:152 (button:disabled:not(.quiet)...) is more specific than 'button.lb-act:disabled { background: none }' in packages/web/src/learn/learn-social.css. For own posts render the count as a <span>, or add the 'quiet' class to .lb-act buttons.

4. **should-fix** · console-badges-1440.png, console-moderation-light.png, console-moderation-dark.png
   - These new baselines are taken with the console's sticky top bar over the panel. The panel's heading is hidden ('Badges and streaks' is missing; moderation starts at its intro line), and the bar's 'Community' is cut at the left edge. A broken heading would pass this test. It is a fault in the capture, not in the page.
   - Fix: In packages/e2e/visual/achievements.visual.ts and social.visual.ts, make the viewport taller than the panel before the element screenshot (about 2300 px for badges, 1300 px for moderation), or make the top bar static in the screenshot style. Then redraw the baselines.

5. **should-fix** · learn-rewards-390-*.png, learn-leaderboard-390-*.png, contests-list-390-*.png, learn-discussion-lesson-390-*.png
   - The fixed bottom bar is drawn across the middle of the tall captures. It covers the part most worth checking: the Claim button on Rewards, 'How points work' on the leaderboard, the December Cup row's tags in Contests, and the end of the lesson's empty state. None of these is covered by a baseline at 390 px.
   - Fix: In the visual specs for these screens, set the viewport height to the page height (or hide the bottom bar in the screenshot style) before the full-page or element capture. Redraw the baselines.

6. **should-fix** · console-results-390-light.png
   - Already there before this PR (pixels equal to the old baseline). At 390 px the marks chart shows bands only up to 60–70, and the 'Qualifies at 50%' line stands over the 30–40 band. The line is placed as a percentage of the visible box, while the bars run wider and scroll. Staff read a wrong cut-off.
   - Fix: packages/console/src/components/Results.tsx around line 281: put .cutoff-line inside the same scrolling, full-width element as the <ol>, so 'left: at%' is measured against all bands.

7. **should-fix** · console-exams-390-light.png
   - Already there before this PR (same as the old baseline). The page is 456 px wide on a 390 px phone. The exams card runs past the screen, the top bar ends early, and the whole page scrolls sideways.
   - Fix: Let the exams table's title cell wrap and give the card min-width: 0 with its own overflow in the console's Exams list. Then redraw this baseline at 390 px.

8. **should-fix** · console-welcome-390-light.png
   - Already there before this PR (same as the old baseline). 'Send the link again' hangs over the right edge of the 'Confirm your email address' banner, and squeezes its text into a narrow column.
   - Fix: Let the kit's Banner wrap its action under the text below about 480 px. It is used by ConfirmEmail in packages/console/src/App.tsx around line 1345.

9. **polish** · learn-badges-390-light.png, learn-badges-390-dark.png, learn-badges-1440-*.png
   - In an open group the next badge appears twice with the same words: 'Ten in a row, 4 of 10 days' in the card's header and again in the stamps. At 390 px the two sit directly on top of each other.
   - Fix: packages/web/src/learn/achievements-badges.tsx, Group: hide .la-group-next while the group is open, at least on narrow screens.

10. **polish** · contests-list-390-*.png beside learn-badges-390-*.png and contests-after-390-*.png
   - Page titles differ in size on phones. 'Contests' is about 22 px, while 'Achievements' and 'Weekly 13' stay near 28 px.
   - Fix: packages/web/src/learn/learn.css reduces only .ln-page-h1 to --text-xl on narrow screens. Use that class for the h1 in LearnAchievements.tsx:53 (dropping '.la-page > h1' in learn-badges.css) and on the past contest's page.

11. **polish** · learn-discussion-390-light.png, learn-discussion-390-dark.png
   - The workspace tab strip ends in a hard cut at 'Submissions'. Nothing shows that 'My note' follows. TP2-PLAN 11.5 asks for a fade at the hidden edge.
   - Fix: packages/web/src/learn/learn-workspace.css, .lw-tabs: add the mask-image fade that learn-help.css:690 already uses, only when the strip overflows.

12. **polish** · learn-discussion-*.png, learn-discussion-lesson-*.png
   - With an empty composer the disabled 'Preview' segment gets its own border and fill inside the Write / Preview switch, so it looks like a second, faded button.
   - Fix: Same cause as the like button: packages/brand/src/base.css:152. Reset border and background for disabled buttons inside the kit's Seg.

13. **polish** · learn-discussion-1440-light.png, learn-discussion-1440-dark.png
   - A first-level list in a post has hollow second-level bullets, because the post itself sits inside the threads' <ol>.
   - Fix: packages/web/src/learn/learn-social.css: add '.lb-md ul { list-style: disc }' and '.lb-md ul ul { list-style: circle }'.

14. **polish** · learn-streak-panel-1440-dark.png, learn-streak-panel-390-dark.png
   - In dark theme the rings of the coming days, the disc behind the large flame and the empty part of the milestone meter almost vanish into the panel. The week seems to end on Thursday.
   - Fix: packages/brand/src/engage.css: use --line-2 for the border of .eng-day-ahead and .eng-day-before, and a step lighter than --sunk for the disc and meter track inside the popover.

15. **polish** · console-badges-1440.png
   - In every row the arrows and Edit sit about 8 px below the middle of the badge and its words. The Milestones rows are centred correctly.
   - Fix: The console's general '.row' class adds a top margin inside the list. In packages/console/src/components/learn-badges.css add '.la-rows > li > .row { margin: 0 }'.

16. **polish** · console-coin-store-1440.png
   - 'New item' sits tight under the last table row, and the 'Description' label sits tight under the row of fields, so the form reads as part of the table.
   - Fix: Give the New item form a top margin and rule, and a 14–16 px gap between its rows, as the badge editor has with .la-stack.

17. **polish** · learn-badges-*.png, learn-rewards-*.png, learn-streak-panel-*.png
   - The test data contradicts itself. The streak is 12 days (best 31) and the 10-day milestone is reached, yet the badge 'Ten in a row' stands at 4 of 10 days. The baselines record a state that should not occur.
   - Fix: packages/web/src/learn/fixtures-badges.ts: mark ten-in-a-row as earned and use a 21-day badge at 12 of 21 as the next one.

18. **polish** · contests-list-1440-*.png, contests-list-390-*.png
   - The test data contradicts itself. The rating card says '+41 in Weekly 13', but the list gives Weekly 13 −8 and December Cup +41.
   - Fix: packages/e2e/visual/contests.visual.ts, the RATING history built from AFTERS (line 23): name the last entry December Cup and the one before it Weekly 13 (−8).

19. **polish** · No image shows this; found in the source while tracing learn-badges
   - Two lanes both define .la-head: learn-badges.css and learn-aptitude.css. The streak panel and the home card also load learn-badges.css, so after moving between pages the Aptitude header can take the badges' alignment and gap.
   - Fix: Rename one side (for example .lap-head in learn-aptitude.css), or scope the badges' rule as '.la-page .la-head'. Do the same for .la-check, which my search also found in both files.


## space (69 images)

I looked at all 69 images in the group (planner 16, space 32, account 12, help 6, reports 3), at 1440 and 390 in the themes drawn. There is nothing that must be fixed before merge. I found 7 should-fix and 9 polish items.

The should-fix items:
1. The planner asks "How much do you know already?" and the only answer is "All of it", which says the opposite of what it does.
2. The report row breaks up on a phone and strands its arrow.
3. List cards say "0 of 0 solved".
4. The company page's "By topic" bars are full and green with nothing solved.
5. The period control is cut off on the phone company page.
6. A new learner's desktop profile has about 800 px of empty space on the left.
7. The account page says the email is not confirmed but gives no way to confirm it.

The rest is clean. Dark and light colours are right, and platform text is English throughout. I saw no reference-site names, invented numbers or internal wording. The structure follows the study sections: the wizard with its saved draft and step bar, the sprint and dashboard cards, the profile sections, the account area with its danger zone, and help with search, topics and "Still stuck?".

I did not count these as faults:
- The magenta blocks are the specs' own masks over dates.
- The phone tab bar and the short sidebar in the middle of tall images come from full-page capture.
- The space and account pages show 3 phone tabs and the planner shows 5. That is launch mode being on or off in the seeds.

None of these images has an older baseline on the branch, so there was nothing to compare them with. The specs do not draw 390 light for account, help and reports. They also do not draw empty My Space pages, the public view of a profile, the AI credits page or the other planner steps, so I have not checked those.

1. **should-fix** · learn-planner-subjects-{1440,390}-{light,dark}.png
   - The question "How much do you know already?" has one radio, "All of it", with the hint "From your first program, with every lesson". It reads as "I already know all of it", the opposite of what it does. A radio with one option is also a dead control. The label in the image is seeded, but the console gives every newly added track the same level (PlannerAdmin.tsx:349, id "full", label "All of it"), so real learners will see this. The CP template in packages/core/src/learn-planner.ts:385 also uses "All of it".
   - Fix: In packages/web/src/learn/planner-wizard.tsx, SubjectCard (legend at line 432), show a plain line (hint and estimate) instead of the radio group when subject.levels.length === 1. Change the legend to "Where do you want to start?", or rename the default level to "Start from the beginning" in PlannerAdmin.tsx:349 and learn-planner.ts:385, and in the e2e seed learn-planner-seed.ts:32.

2. **should-fix** · learn-reports-390-dark.png
   - The report row breaks up on a phone. "New reply" floats at the right of the text, while "Being looked at" drops to a second line at the left with the row's chevron stranded next to it, mid-row.
   - Fix: packages/web/src/learn/learn-help.css, the @media (max-width: 560px) block (.le-row flex-wrap: wrap, .ln-grow flex-basis: 60%). For .le-row-a use a grid of "text chevron" over "tags chevron". In LearnReports.tsx wrap the two tags in one span so they stay together under the text and the chevron stays at the right, centred.

3. **should-fix** · learn-space-lists-{1440,390}-{light,dark}.png
   - Both list cards say "0 of 0 solved, and 1 quiz question" (or 2) above an empty progress bar. A list of quiz questions has no problems to solve, so "0 of 0" and a bar that can never fill look broken.
   - Fix: packages/web/src/learn/LearnLists.tsx, ListLink (lines 100-118): when l.problems === 0, leave out the bar and the "x of y solved" text and show only "1 quiz question", or "Empty" when there are none. Line 202 on the list page prints the same "0 / 0 solved" for such a list.

4. **should-fix** · learn-space-company-{1440,390}-{light,dark}.png
   - The "By topic" card fills all three bars completely in green while the same page says "0 / 3 solved". Green (--tick) means passed or done in DESIGN-SYSTEM.md, and the profile's "By topic" card uses the same green bar for solved work. So this reads as every topic finished, when it only shows how many problems were asked.
   - Fix: Give the count bars on the company page a neutral or --pen fill. For example, add a modifier class (lds-bar-count, with i { background: var(--pen) }) in learn-space.css next to .lds-bar i (line 221), and use it in LearnCompanies.tsx:259.

5. **should-fix** · learn-space-company-390-{light,dark}.png
   - The period control is cut at the card's right edge: the last option shows as "All time" sliced through the final letter, and its count is hidden. There is no fade or other sign that it scrolls.
   - Fix: packages/web/src/learn/learn-space.css, @media (max-width: 640px): hide the count spans in .lds-tablehead's Seg, or reduce the button padding, so all four options fit in 326 px. Otherwise add the end-fade mask already used by .le-nav in learn-help.css.

6. **should-fix** · learn-space-profile-1440-{light,dark}.png
   - For a new learner the left column ends at Projects (about y=930) while the right column runs on to y=1735 with six stacked "Add ..." cards. Two thirds of the page width is empty for about 800 px. Every new account starts in this state.
   - Fix: packages/web/src/learn/LearnProfile.tsx:164-166 splits the sections by MAIN. Add the work and studies sections to MAIN so they sit under Projects. Or, on the owner's own page, gather the empty optional sections (skills, coding profiles, social links, other links) into one "Add to your profile" card.

7. **should-fix** · learn-account-1440-{light,dark}.png, learn-account-390-dark.png
   - The overview says "Email not confirmed yet" but gives no way to act on it. The learner is told of a problem and left there, though Learn already has a "send the link again" call in LearnApp.tsx:888.
   - Fix: packages/web/src/learn/LearnMyAccount.tsx:271: when !emailVerified, add a small "Send the link again" button that uses client.resendVerification(), with the same success line as LearnApp.tsx:894.

8. **polish** · learn-account-1440-{light,dark}.png, learn-account-390-dark.png
   - The page's subtitle promises "Your plan, your purchases and the account itself.", but this learner has no purchases and the section is left out with no word. It looks as if something is missing.
   - Fix: LearnMyAccount.tsx:37: change the subtitle to "Your plan and the account itself." when there are no orders, or show the Purchase history heading with "Nothing bought yet."

9. **polish** · learn-account-preferences-1440-{light,dark}.png, learn-account-preferences-390-dark.png
   - The first heading, "Look", starts about 28 px lower than the first heading on Overview, Devices and Privacy, so the content jumps when you change tabs. The gap comes from the empty "Saving / Saved" status line, which keeps its height and a full grid gap.
   - Fix: packages/web/src/learn/learn-help.css:38 (.le-status): its negative margin is only --space-3 while the .le-main gap is --space-6. Position it absolutely at the top right of .le-main, or cancel the full line height and gap.

10. **polish** · learn-account-preferences-390-dark.png
   - In the Editor card each select sits about 30 px below its label, further than in the Language card, and the selects have three different widths (148, 158 and 155 px). The rows look loose and uneven. The uneven widths show at 1440 too.
   - Fix: learn-help.css: in @media (max-width: 560px) give .le-set a row-gap of about 6px, zero the base label margin (.le-set label { margin: 0 }), and use a fixed width for .le-select: about 170px on desktop, 100% on a phone.

11. **polish** · learn-space-companies-1440-{light,dark}.png, learn-space-experiences-1440-{light,dark}.png
   - The search box sits 2 to 3 px higher than the controls beside it. On the companies page its centre is at y=317.5 and the period control's is at y=320. The cause is the bottom margin that base.css puts on every label, and the search box is a label.
   - Fix: packages/web/src/learn/learn-space.css:451: add margin: 0 to .lds-search.

12. **polish** · learn-space-experience-{1440,390}-{light,dark}.png
   - The linked problem "Pair with target sum" looks like plain text. It has no link colour, icon or row border, and it is indented a few pixels from the text above it. A learner would not know that it opens a problem.
   - Fix: Give the row in the round block the kit's bordered row with an arrow, or at least the --pen-text colour, and align its left edge with the paragraph. The styles are in learn-space.css, near .lds-round (line 585).

13. **polish** · learn-space-profile-1440-{light,dark}.png
   - In the Coding profiles card the plus icon wraps onto its own line above "Add your profile on another coding site". The other cards keep the icon and the words on one line.
   - Fix: Shorten the words in LearnProfile.tsx:178 to "Add a coding profile", or set flex-wrap: nowrap on .lds-add in learn-space.css:861.

14. **polish** · learn-planner-dashboard-{1440,390}-{light,dark}.png
   - In "Today's progress" the small grey labels (Tasks, Time spent, Scheduled, Progress) sit about 4 px higher than their bold values, so the two sides of each row do not line up.
   - Fix: packages/web/src/learn/planner-pages.css:127: add align-items: baseline to .lc-stats-rows > div.

15. **polish** · learn-help-1440-{light,dark}.png, learn-help-390-dark.png
   - The Contests topic uses the flag icon. The flag means "report" everywhere else on this screen (My reports in the sidebar, the Report a problem button), and Contests in the sidebar is a trophy.
   - Fix: Use the Trophy icon for the contests topic in packages/web/src/learn/LearnHelp.tsx.

16. **polish** · learn-space-write-{1440,390}-{light,dark}.png
   - The "Round 1" card has different corners and padding (14 px, small radius) from the cards above and below it (16 px, card radius). Its fields are 2 px out of line with theirs.
   - Fix: packages/web/src/learn/learn-space.css:617: on .lds-round-edit set padding: 16px and the same radius as .ln-card.


## tools (48 images)

I looked at all 48 images in the group. There are 2 must-fix, 6 should-fix and 8 polish faults. I saw no overlapping text, no Hinglish or Hindi in platform text, and no placeholder text such as '[to fill]'. Both themes use the right page and panel colours.

**Landing text:** I read it word by word, including the FAQ answers in the source. It is plain English, only about Learn, with no invented numbers or people, and nothing I could see as false; I did not test each claim against the running product. The problem is the 'Pricing' link in its header and footer. 'Free now' says only that what is open costs nothing.

**Must fix:** remove 'Pricing' from the landing, and reword the pricing and hall of fame text that matches the reference site.

**Fix next:**
- Pricing and referral both sell a plan the site says is not on sale.
- Sahayak stays available during a timed set whose own default rules forbid AI help.
- The outside pages never load IBM Plex Sans.
- The empty blog shows search and filter controls that do nothing useful.
- The formulas table is cut off on a phone.

The structure follows the study's sections 9, 14, 15, 17, 19, 20, 24, 25 and 27 closely enough. Parts missing from the images, such as sheets, stories and posts, are absent because the test site has none or has those screens off. The fixed bottom bar crossing the middle of long phone images comes from full-page capture and is not a fault; the pink boxes are test masks.

1. **must-fix** · public-landing-1440-dark.png, public-landing-1440-light.png, public-landing-390-dark.png, public-landing-390-light.png
   - The landing must not mention pricing, but 'Pricing' is in its top nav and again in the footer under 'More'. It leads to a page headed 'Upgrade your plan', next to the landing's own 'Free now' section. It appears whenever the pricing screen is on, as it is in this test site. No referral text or link is on the landing.
   - Fix: packages/api/src/learn-public.ts:150 and :161: leave the Pricing link out of the frame's nav and footer for the landing page (path ''), or drop it from the outside nav until a plan is on sale. Add a check in learn-public-routes.test.ts that the landing HTML has no 'Pricing'.

2. **must-fix** · learn-pricing-1440-dark.png, learn-pricing-1440-light.png, learn-pricing-390-dark.png, learn-pricing-390-light.png, learn-hall-of-fame-1440-dark.png, learn-hall-of-fame-1440-light.png, learn-hall-of-fame-390-dark.png, learn-hall-of-fame-390-light.png
   - Some wording matches the reference site as recorded in TUF-STUDY-DEC sections 17 and 25. Pricing has the category tab 'Learn with clarity', the 'N features' line under each tab and the heading 'Upgrade your plan'. Hall of fame has the button 'Submit your achievement'. The structure may be similar, but the words should be ours.
   - Fix: packages/api/src/learn-public-defaults.ts:26-27: rename the tag, e.g. 'Lessons'. Line 125: use e.g. 'Plans'. packages/web/src/learn/LearnHallOfFame.tsx:198: use e.g. 'Share your story'. Say '3 things' or show no count under the tabs. Update learn-public.spec.ts, LearnPublic.test.tsx, fixtures-public.ts and learn-public-routes.test.ts.

3. **should-fix** · learn-pricing-1440-dark.png, learn-pricing-1440-light.png, learn-pricing-390-dark.png, learn-pricing-390-light.png
   - With no plan on sale the page contradicts itself. The heading is 'Upgrade your plan' and the line below says 'Prices include GST...', then 'No plan is on sale now. Everything open on this site is free to use.' The table then says Free gets only 'First modules' of lessons and dry runs, and no study plan. 'About payments' and 'Your progress stays when you upgrade' also talk about buying something that cannot be bought. A learner cannot tell what is free, and 'Start learning' and 'Start for free' do the same thing twice.
   - Fix: packages/web/src/learn/LearnPricing.tsx, and pricingHtml in packages/api/src/public-html.ts: when Plus is off or there are no products, show a plain heading ('Plans'), the 'free now' message and one button. Hide the GST line, compare table, payment questions and closing call to action until a plan is on sale. Check 'First modules' against what the site really locks.

4. **should-fix** · learn-referral-1440-dark.png, learn-referral-1440-light.png, learn-referral-390-dark.png, learn-referral-390-light.png
   - The page promises '10% of their first plan for you' and '10% off for your friend' and offers 'Make my link', while the same site says no plan is on sale, so nothing can be earned. The worked example required by section 24 is also missing, because there is no plan to compute it from. The small print is unclear: 'For accounts up to 30 days old' does not say it means the friend's account.
   - Fix: packages/web/src/learn/LearnReferral.tsx: when no plan is on sale, replace the offer with a short 'Referrals open when plans do' state, or do not let the screen be on. Line 219: write 'Your friend's account must be at most 30 days old. You can earn from up to 20 friends a month. A reward is due 15 days after the payment.'

5. **should-fix** · learn-tools-paper-1440-dark.png, learn-tools-paper-1440-light.png, learn-tools-paper-390-dark.png, learn-tools-paper-390-light.png
   - During the timed set the Sahayak AI button is still offered: twice on desktop (sidebar 'Ask Sahayak' and top bar 'Sahayak') and in the phone's bottom bar. The set's own default instructions say 'no notes, no internet and no AI help until you hand it in'.
   - Fix: While a paper is open, hide or lock Sahayak in the shell. LearnAptitudeTopics.tsx already knows through onPaper/setPaper: pass that to LearnApp.tsx (openSahayak at 343, buttons near 723 and 1071), including Ctrl+J. I found no such check in the API, so also check whether the server should refuse questions while an attempt is open.

6. **should-fix** · public-landing-1440-dark.png, public-landing-1440-light.png, public-landing-390-dark.png, public-landing-390-light.png, public-blog-1440-dark.png, public-blog-1440-light.png, public-blog-390-dark.png, public-blog-390-light.png
   - The outside pages are drawn in a system fallback font (wide DejaVu-like letters), not IBM Plex Sans as DESIGN-SYSTEM section 4 asks, so they do not look like the same product as Learn. The CSS names IBM Plex Sans but never loads it. The wider letters also push the footer wordmark about 70 px past the 1080 px content column at 1440, and almost to the screen edge at 390.
   - Fix: packages/api/src/public-html.ts, PUBLIC_CSS (line 64): add @font-face rules for the self-hosted IBM Plex Sans woff2 (latin 400/600/700, font-display swap) and JetBrains Mono for the code. page-headers.ts:58 already allows font-src 'self'. Then recheck the '.big' size (line 97) so the wordmark stays inside the column.

7. **should-fix** · public-blog-1440-dark.png, public-blog-1440-light.png, public-blog-390-dark.png, public-blog-390-light.png, learn-blog-1440-dark.png, learn-blog-1440-light.png, learn-blog-390-dark.png, learn-blog-390-light.png
   - With no post published, the blog still shows a search box and a lone 'All' filter, plus a 'Share' button in Learn. None of them is useful on an empty blog. Learn's version also has two blue buttons side by side, 'Start learning' and 'Start with a course', that both send the learner to the courses.
   - Fix: packages/web/src/learn/LearnBlog.tsx (search at about line 113, chips at about 130) and the blog page in packages/api/src/public-html.ts (lines 373-378): when there are no posts and nothing was searched, leave out search, chips and Share. Hide the chip row whenever there are no tags. Drop the action from the 'first post' empty state or hide the promo card there.

8. **should-fix** · learn-tools-cheat-sheet-390-dark.png, learn-tools-cheat-sheet-390-light.png
   - On a phone the Formulas table is cut at the right: the header reads 'CONDITION' with the last letter sliced off, and 'before the rise' and 'A fall is negative' are cut mid-word. The condition is what makes a formula safe to use, and nothing hints that the table scrolls sideways.
   - Fix: packages/web/src/learn/learn-tools.css: under 600 px stack each row (situation, formula, then condition as a labelled line), or let the three columns shrink to fit. At the least add an edge fade that shows it scrolls.

9. **polish** · learn-tools-cheat-sheet-1440-dark.png, learn-tools-cheat-sheet-1440-light.png, learn-tools-cheat-sheet-390-dark.png, learn-tools-cheat-sheet-390-light.png
   - The formulas mix two typefaces (serif digits and brackets, sans italic letters), and the fractions are so small that r/100 and f/100 are hard to read. The table also has no bottom line, so its side borders hang open below the last row.
   - Fix: packages/web/src/learn/learn-tools.css:46 (.lg-math): set one math font stack, a larger size (about 1.15em) and display-style fractions in the table. Give the table's last row its bottom border.

10. **polish** · learn-blog-1440-dark.png, learn-blog-1440-light.png, learn-blog-390-dark.png, learn-blog-390-light.png
   - The 'Latest' heading sits right on top of the dashed empty box with no gap, while 'History' on the referral page has proper space above its box.
   - Fix: packages/web/src/learn/LearnBlog.tsx: give the Featured and Latest <section> elements className='lh-sec' (it has the grid gap in learn-public.css:24).

11. **polish** · learn-tools-ide-390-dark.png, learn-tools-ide-390-light.png
   - The status bar breaks in two: download stays on the right of the first line while open and save drop to the left of a second line, so three related buttons look unrelated.
   - Fix: packages/web/src/learn/learn-tools.css:926 (.lg-status): wrap the three file buttons in one group with margin-left:auto so they move together, or hide 'UTF-8' and 'Spaces: 4' under 600 px so all fits on one line.

12. **polish** · learn-tools-ide-1440-dark.png, learn-tools-ide-1440-light.png, learn-tools-ide-390-dark.png, learn-tools-ide-390-light.png, learn-tools-paper-1440-dark.png, learn-tools-paper-1440-light.png, learn-tools-paper-390-dark.png, learn-tools-paper-390-light.png
   - Disabled plain buttons get a filled grey box while the enabled ones beside them have none, so the disabled one stands out most: the reset icon in the IDE's Input header, and 'Clear my answer' in the paper.
   - Fix: packages/brand/src/kit.css: for .ln-icon-btn:disabled and .ln-btn-ghost:disabled keep the background and border transparent and only mute the text or icon colour.

13. **polish** · learn-tools-ide-1440-light.png, learn-tools-ide-390-light.png
   - In the light theme the code uses the editor library's default colours (orange <iostream>, bright blue main) instead of the design system's code colours. The orange on the near-white background looks below the 4.5:1 the design system asks for. This editor is shared, so other Learn pages are affected too.
   - Fix: packages/web/src/components/CodeEditor.tsx:82: replace defaultHighlightStyle with a light HighlightStyle built from the --code-* tokens, as darkHighlight (line 69) does for dark.

14. **polish** · learn-hall-of-fame-390-dark.png, learn-hall-of-fame-390-light.png, learn-tools-core-cs-390-dark.png, learn-tools-core-cs-390-light.png
   - On a phone the Company select stops about 30 px short of the story grid's right edge, and the Core CS topic search stops short of its card's right edge, so both look misaligned.
   - Fix: Under 600 px make them full width: '.lh-pick, .lh-pick > select { width: 100% }' in packages/web/src/learn/learn-public.css (about line 392), and '.lg-find { flex: 1 1 100% }' in learn-tools.css:783.

15. **polish** · learn-tools-aptitude-390-dark.png, learn-tools-aptitude-390-light.png
   - In the phone topic card, 'Percentages' sits higher than its arrow, with an empty strip of about 40 px below it before 'Resources', so the name row looks broken.
   - Fix: packages/web/src/learn/learn-tools.css, phone rules for the topics table: put the name and arrow in one row with align-items:center and remove the leftover cell padding.

16. **polish** · learn-tools-aptitude-1440-dark.png, learn-tools-aptitude-1440-light.png, learn-tools-cheat-sheet-1440-dark.png, learn-tools-cheat-sheet-1440-light.png
   - The images depend on the order the tests run in. The first (1440 dark) shows set 1 as not started. The later ones show it as started (dashed blue ring, timer icon) because the first run opened the paper on the same account. Running one theme or size alone would not match its baseline.
   - Fix: packages/e2e/visual/learn-tools.visual.ts: use a fresh learner per theme and width, or start the set once in beforeAll so every image shows the same state.
