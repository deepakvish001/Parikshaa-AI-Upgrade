# Lesson brief: Revision 2: decisions

<!-- Made by scripts/content-briefs.mjs from docs/content/curriculum/dsa-cp.json and content/launch/S1/dohraao-decisions/. Change only the angle (between the angle lines); run `node scripts/content-briefs.mjs --chapter dohraao-decisions` to refresh the rest. -->

For the writer: read [WRITER-GUIDE.md](../../WRITER-GUIDE.md) once, then copy [templates/lesson.md](../../templates/lesson.md)
and [templates/quiz.md](../../templates/quiz.md) into a folder named after the chapter, and write. Simple English. This brief
says what this lesson needs; the guide says how every lesson is written.

| | |
|---|---|
| Chapter | `dohraao-decisions` (its address: never changes) |
| Where | S1, module "Making decisions: if-else", after: `else-if-and-switch`, `dohraao-variables-io` |
| Words | about 2,500 of lesson text (code not counted; the page now has 865) |
| Sections | 9, in the order below |
| Slides | yes: at least 1 dry run as a `[!STEPS]` table (§ Slides) |
| Pictures | at least 1 concept picture: WebP or PNG, 1600 px wide or more, alt text and a caption (§ Pictures) |
| Code | C++ and Java, the same program in both, each one whole and runnable; worked examples: 3 or more, at most 3 programs (6 code blocks) in a section |
| Quick check | 5 questions in `quiz.md` |
| Asked in interviews | medium |
| Hand in | a folder or zip `dohraao-decisions/` with `lesson.md`, `quiz.md` and `images/` |

## After this lesson the learner can

- make a decision table for a problem with many conditions
- check conditions at the edge values: 0, equal values and each threshold
- turn a long if-else into a short, clear ladder in the right order

## Angle

<!-- angle:start -->
**What this chapter is.** A revision chapter. It closes stage S1's module on decisions: `if`-`else`, the logical
operators, `else if` ladders and `switch`. The learner has met every tool already, 2 to 4 weeks into coding. What they
lack is choosing the right tool fast and getting the edges right against the clock. So this lesson teaches **no new
syntax**. It teaches 2 habits: **make a decision table before you write a ladder**, and **test at the edges**: 0,
equal values, and both sides of every threshold.

**The thread through the lesson.** One running problem idea, the delivery charge of a small courier shop, comes back in
sections 3, 4 and 8, so the learner sees one table turn into one ladder and one set of tests.

**What each part must do.**

- *Recap (section 2):* one short paragraph per tool, each with a 2-line example: `if`-`else`; a default value changed by
  an `if`; an ordered `else if` ladder for slabs ("from 50 to 74"); `switch` for a few exact values (day 1 to 7); `&&`
  and `||`; a guard first (`d != 0 && x / d > 2`).
- *Which tool when (section 3):* a table "clue in the story → tool", then the decision table: one row per case, the
  condition, an example, the output. Then the 3 checks: every input lands in a row; overlapping rows (all equal is also
  two equal) go in the right order; the examples become the tests.
- *Worked examples (section 4):* 3, each a whole program in C++ and in Java with its input and output: the biggest of 3
  numbers with a tie (3 9 9); the kind of triangle, built from its decision table, with "not a triangle" checked first;
  the courier charge (up to 500 g costs 40, each started 250 g after that costs 15), run on 500, 501 and 1100 grams.
- *Traps (section 5):* `if (x = 5)`, `1 < x < 5`, a missing `break`, Java's `==` on strings, `&` against `&&`. One line
  of code each, what it really does, the fix.
- *Mistakes (section 6):* 10, each with the one input that exposes it: the ladder in the wrong order (4 4 4 prints
  "Isosceles"), `>` where `>=` was meant (499 and 500), no final `else`, a guard after the division, and so on.
- *Practice (section 8):* how to spend 15 minutes on a problem: 4 minutes for the table, check coverage and order, code,
  run every row's example, submit; on a wrong answer, read the 10 mistakes before taking a hint.

**Pictures (2).**

1. `ladder.webp`: an `if`-`else` ladder drawn as a staircase going down. Each step is a condition (drawn as a symbol,
   no words); a small figure walks down and stops on the first step that lights up; the steps below are grey. Alt:
   "An if-else ladder drawn as a staircase: the walk goes down one step at a time and stops at the first step whose
   condition is true; the steps below it are never checked." Caption: "A ladder stops at the first true condition, so
   the order of the steps is part of the logic."
2. `edges.webp`: a number line from 0 to 1000 with the threshold 500 marked, and 3 dots at 499, 500 and 501. Alt: "A
   number line with the threshold 500 marked and 3 test points: 499 just below it, 500 on it and 501 just above it."
   Caption: "Test just below, on and just above every threshold."

**Slides.** Keep the courier walk below for 1100 grams in section 4. Add the same walk for 501 grams (1 started block,
cost 55) in section 8, as the edge row's example run by hand before submitting, so the learner sees the edge. One
slides table in a section: Learn shows it at the end of its section (WRITER-GUIDE §6).

**Quick check (5).** The ladder order (4 4 4); which 3 inputs test "free delivery from 499"; what `1 < x < 5` gives in
C++ for `x = 9`; what a `switch` without `break` prints; which tool fits "day 1 to 7".
<!-- angle:end -->

## Sections and words

Keep this order and these kinds; you may make a heading clearer. Each section starts `## [kind] Heading`.

| # | Kind | Heading | Words | What goes in it |
|---|---|---|---|---|
| 1 | `why` | Why it matters: revision makes memory stick | 150 | Where this shows up: a contest, an interview, real code. 2-4 short paragraphs. No story about yourself. |
| 2 | `concept` | What this part taught (a short recap) | 300 | One idea, explained simply, with a small example. Bold the one line to remember. |
| 3 | `concept` | Spot the pattern: which tool when | 300 | One idea, explained simply, with a small example. Bold the one line to remember. |
| 4 | `example` | Mixed worked examples | 550 | Worked examples: the problem, the thinking, the C++ and Java program, what it prints. |
| 5 | `note` | C++ and Java: the list of traps | 200 | A short list the learner keeps: traps, differences, rules. Callouts welcome. |
| 6 | `misconception` | The 10 most common mistakes | 300 | "Many learners think X. Actually Y, because Z." Each one with a tiny example that shows it. |
| 7 | `interview` | Questions and answers (make it stick) | 300 | Questions an interviewer asks, each with the answer a strong candidate gives (2-5 sentences). |
| 8 | `concept` | How to do the practice set (with time) | 300 | One idea, explained simply, with a small example. Bold the one line to remember. |
| 9 | `summary` | Summary and revision card | 150 | The cheat sheet: 5-8 bullets, then the revision card (a question and a 3-line answer). |

## Slides

The lesson on the page now has this walk. Keep the idea and make it better: every step one
short sentence, the values after the step, 5-12 steps. The sentence above the table says what the whole walk shows.
One slides table in a section: Learn shows it at the end of its section, after the text and the programs.

> [!STEPS]
> Dry run of the courier charge for 1100 grams: above 500, so extra is 600, which is 3 started blocks of 250 grams, and the cost 40 + 45 = 85 is printed.
>
> | Step | What happens | Variables | Output |
> |---|---|---|---|
> | 1 | Read weight = 1100 grams. | weight = 1100 |  |
> | 2 | Is 1100 <= 500? No, so take the else. | weight = 1100 |  |
> | 3 | extra = 1100 - 500 = 600 grams above the base. | weight = 1100; extra = 600 |  |
> | 4 | Started blocks of 250 g: (600 + 249) / 250 = 3 (250, 250 and a started third). | weight = 1100; extra = 600 |  |
> | 5 | cost = 40 + 3 × 15 = 85. | weight = 1100; extra = 600; cost = 85 |  |
> | 6 | Print 85. | weight = 1100; extra = 600; cost = 85 | 85 |

Tables on the page now: "A decision table for the triangle problem: each row is a case with the condition that decides it, an example input and the output.". Write them as Markdown tables.

## Pictures

At least 1 concept picture, as the angle says: what it shows, its alt text (what someone who cannot see it needs to know) and
its caption. WebP or PNG, at least 1600 px wide, at most 2 MB, light background, no words inside the picture, no SVG.
A drawing of data (an array, a table of values, a step-by-step walk) is a table or slides, not a picture.

## Code

Every program whole (it compiles and runs as it is), C++ first and then the same program in Java, each block marked
```` ```cpp run ```` / ```` ```java run ```` with its input and output blocks after it (WRITER-GUIDE §7).
The lesson on the page now runs these; keep what is good:

- cpp: Example 1, C++: the biggest of three.
- java: Example 1, Java.
- cpp: Example 2, C++: what kind of triangle.
- java: Example 2, Java.
- cpp: Example 3, C++: a courier charge.
- java: Example 3, Java.

The curriculum's notes on the two languages (in Hinglish; the angle says them in English):

- C++: if (x = 5), switch fall-through, 1 < x < 5: teen C++ jaal dobara.
- Java: String ka == (S2 me), & vs &&: Java jaal dobara.

## Quick check

5 questions, 4 options each, one right; each with a one-line "why". Test understanding, not a sentence from the lesson.
The questions on the page now (you may use an idea, in your own words):

- `big = a; if (b > big) big = b; if (c > big) big = c;` with a = 3, b = 9, c = 9. What is big?
- Sides 4 4 4. A ladder checks "two equal" before "all equal". What does it print?
- Do sides 2, 3 and 5 make a triangle under `a + b > c && b + c > a && a + c > b`?
- Courier: up to 500 g 40 rupees, each started 250 g extra 15. What is the cost for 750 g?
- Which inputs best test the rule "free if the order is at least 499"?
- A ladder prints a grade for 0–100 but has no final else. What can go wrong?

## The problems after this lesson

The learner practises these next (L0: 12, L1: 3). Claude writes them; do not write them. Your examples should
prepare the learner for them without solving one.

- `ac-mode-by-temp` (L0): Label a Temperature as Cold, Pleasant or Hot
- `lift-capacity-check` (L0): Check Both Limits of a Lift
- `water-bill-category` (L0): Category of Water Use by Slab
- `shipping-charge-zone` (L0): Courier Charge from Zone and Weight
- `middle-of-three` (L0): Middle Value of Three Different Numbers
- `attendance-eligibility` (L0): Exam Eligibility with a Medical Exception
- `roman-digit-value` (L0): Value of a Single Roman Numeral
- `bank-interest-tiers` (L0): Interest with a Rate by Deposit Band
- `sort-three-numbers` (L0): Sort Three Numbers Using Swaps
- `time-gap-minutes` (L0): Minutes Between Two Clock Times
- `cheapest-data-plan` (L0): Cheapest Plan for the Data Used
- `hand-game-winner` (L0): Winner of One Rock Paper Scissors Round
- `king-moves-count` (L1): Count a Chess King's Legal Moves
- `rooms-overlap-area` (L1): Overlap Area of Two Rectangles
- `metro-zone-fare` (L1): Metro Fare from Zones Crossed

## SEO

Claude sets the search fields when your lesson comes in (English only: CONTENT-FORMAT §2j). They are here so your title
and first paragraph say the same thing in plain words. Suggest a better title if one comes to you.

<!-- seo:start -->
```yaml
seo_title: "If-else revision: decision tables and edge cases"   # 48 characters (at most 60)
seo_description: "Revise if-else the way tests check it: build a decision table, order the ladder, and test 0, equal values and every threshold, in C++ and Java."   # 143 characters (120-155)
seo_keywords: ["if else practice","decision table","else if ladder","boundary testing","switch case","c++ conditions","java if else"]   # 7 (4-8)
```
<!-- seo:end -->

## Before you hand it in

- [ ] About 2,500 words; every section of the table, in order, with its `[kind]`.
- [ ] Simple English: short sentences, one idea in each, everyday words, no story about yourself, no links to other problem sites.
- [ ] A dry run as a `[!STEPS]` table; a cheat sheet (`[summary]`) and an interview section with 2 or more questions.
- [ ] Every program runs, in C++ and in Java, and prints what you wrote under it.
- [ ] At most 3 programs (6 code blocks) and 1 slides table in a section.
- [ ] Every picture in `images/`, WebP or PNG, 1600 px wide or more, with alt text and a caption.
- [ ] `quiz.md` with 5 questions.
