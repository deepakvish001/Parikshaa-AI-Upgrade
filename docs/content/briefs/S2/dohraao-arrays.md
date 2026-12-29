# Lesson brief: Revision 5: arrays

<!-- Made by scripts/content-briefs.mjs from docs/content/curriculum/dsa-cp.json and content/launch/S2/dohraao-arrays/. Change only the angle (between the angle lines); run `node scripts/content-briefs.mjs --chapter dohraao-arrays` to refresh the rest. -->

For the writer: read [WRITER-GUIDE.md](../../WRITER-GUIDE.md) once, then copy [templates/lesson.md](../../templates/lesson.md)
and [templates/quiz.md](../../templates/quiz.md) into a folder named after the chapter, and write. Simple English. This brief
says what this lesson needs; the guide says how every lesson is written.

| | |
|---|---|
| Chapter | `dohraao-arrays` (its address: never changes) |
| Where | S2, module "Arrays: one name, many boxes", after: `frequency-arrays`, `two-d-arrays`, `story-to-code`, `array-modification`, `dynamic-arrays`, `structs-and-classes-basics` |
| Words | about 2,500 of lesson text (code not counted; the page now has 1,017) |
| Sections | 9, in the order below |
| Slides | yes: at least 1 dry run as a `[!STEPS]` table (§ Slides) |
| Pictures | at least 1 concept picture: WebP or PNG, 1600 px wide or more, alt text and a caption (§ Pictures) |
| Code | C++ and Java, the same program in both, each one whole and runnable; worked examples: 3 or more, at most 3 programs (6 code blocks) in a section |
| Quick check | 5 questions in `quiz.md` |
| Asked in interviews | high |
| Hand in | a folder or zip `dohraao-arrays/` with `lesson.md`, `quiz.md` and `images/` |

## After this lesson the learner can

- choose an array pattern when the topic is not named
- catch off-by-one and reset mistakes
- solve 1D and 2D questions against the clock
- write the input-reading lines without a starter

## Angle

<!-- angle:start -->
**What this chapter is.** A revision chapter. It closes stage S2's module on arrays: traversal patterns, changing an
array, frequency arrays, 2D arrays, dynamic arrays and turning a story into code. Two things are new here. The
practice problems no longer say which tool they need, and **from this chapter the starter code has no input lines**:
the learner writes the reading part too. The lesson prepares for both: **read the story, pick the pattern, write the
whole program**, and avoid the 2 bugs that cost the most marks with arrays: **off-by-one** and **forgetting to
reset**.

**What each part must do.**

- *Recap (section 2):* one short paragraph per idea, each with a 2-line example: indexes 0 to n − 1; one pass with a
  best-so-far value; changing values in place; counting values in a frequency array; rows and columns in a 2D array;
  a list that grows (`vector`, `ArrayList`) when the count is not given.
- *Which tool when (section 3):* a table "clue in the story → tool": "the most / the first one that" → one pass with
  best-so-far; "how many of each value, values small" → a frequency array; "remove repeats, keep the order" → a seen
  array; "rows and columns" → 2 nested loops; "numbers until the input ends" → a growing list; "rotate by k, k huge"
  → `k % n`. Then how to read the input yourself: `T` test cases, then `n`, then `n` values; and reading until the
  input ends (`while (cin >> x)` in C++; `in.next()` returning `null` in Java).
- *Worked examples (section 4):* 3, each a whole program in C++ and in Java with its input and output: the most common
  value and the list in reverse, over several test cases (the counts reset each time); the best row and the weakest
  column of a marks table (2D); removing repeats while keeping the order (the slides walk this one).
- *Traps (section 5):* C++: `int a[n]` with `n` read at run time is not standard C++ (use `vector`); `v.size()` is
  unsigned, so `v.size() - 1` on an empty vector is a huge number; a global array is zero only once, not per test.
  Java: `int[] b = a` copies the address, not the values; two values of an `ArrayList<Integer>` compared with `==` can differ above 127 (use `equals`);
  `list.remove(1)` removes the value at index 1, not the value 1; `Arrays.fill` to reset.
- *Mistakes (section 6):* 10, each with the input that exposes it: a reverse loop with `i > 0` that never prints
  `a[0]`; `i <= n`; a count array not reset between test cases; resetting a 10^6 array for each of 10^4 test cases
  (too slow: reset only what was used); and so on.
- *Practice (section 8):* how to spend 15 minutes on an untagged problem: 3 minutes to name the pattern from the story,
  write the input lines first, run the samples, then an edge (n = 1, all equal, the largest values).

**Pictures (2).**

1. `array-boxes.webp`: 6 boxes in a row with the indexes 0 to 5 under them; a dashed seventh box at index 6 is crossed
   out. Alt: "6 boxes in a row with the indexes 0 to 5 under them, and a dashed seventh box at index 6 crossed out:
   the last index of 6 boxes is 5." Caption: "n boxes have the indexes 0 to n − 1. Index n is outside the array."
2. `reset.webp`: 2 tally boards for 2 test cases, side by side. On the left, the second board still carries marks from
   the first test; on the right, the second board starts empty. Alt: "2 pairs of tally boards: on the left the second
   test's board still has the first test's marks; on the right it starts empty." Caption: "Reset every count before
   the next test case."

**Slides.** Keep the walk below (removing repeats from 5 3 5 0 3 8 0). Make the `seen` array a column of its own, so
the learner sees each value being marked.

**Quick check (5).** The reverse-loop bug (`i > 0`); resetting with many test cases; which container for an unknown
count; rotating 8 values by 1000000000002; what `b[0] = 7` does to `a` in Java after `int[] b = a`.
<!-- angle:end -->

## Sections and words

Keep this order and these kinds; you may make a heading clearer. Each section starts `## [kind] Heading`.

| # | Kind | Heading | Words | What goes in it |
|---|---|---|---|---|
| 1 | `why` | Why this matters: revision makes it stick | 150 | Where this shows up: a contest, an interview, real code. 2-4 short paragraphs. No story about yourself. |
| 2 | `concept` | What we learnt in this part (short summary) | 300 | One idea, explained simply, with a small example. Bold the one line to remember. |
| 3 | `concept` | Recognise the pattern: which tool when | 300 | One idea, explained simply, with a small example. Bold the one line to remember. |
| 4 | `example` | Mixed worked examples | 550 | Worked examples: the problem, the thinking, the C++ and Java program, what it prints. |
| 5 | `note` | C++ and Java: a list of traps | 200 | A short list the learner keeps: traps, differences, rules. Callouts welcome. |
| 6 | `misconception` | The 10 most common mistakes | 300 | "Many learners think X. Actually Y, because Z." Each one with a tiny example that shows it. |
| 7 | `interview` | Questions and answers (make it firm) | 300 | Questions an interviewer asks, each with the answer a strong candidate gives (2-5 sentences). |
| 8 | `concept` | How to do the practice set (with time) | 300 | One idea, explained simply, with a small example. Bold the one line to remember. |
| 9 | `summary` | Summary and revision card | 150 | The cheat sheet: 5-8 bullets, then the revision card (a question and a 3-line answer). |

## Slides

The lesson on the page now has this walk. Keep the idea and make it better: every step one
short sentence, the values after the step, 5-12 steps. The sentence above the table says what the whole walk shows.
One slides table in a section: Learn shows it at the end of its section, after the text and the programs.

> [!STEPS]
> Worked example 3 on 5 3 5 0 3 8 0: each value is added to the output list only the first time it is seen, giving 5 3 0 8 with size 4.
>
> | Step | What happens | Array | Variables | Output |
> |---|---|---|---|---|
> | 1 | Read 5: not seen yet. Mark it and add it: out = 5. | [*5*] | x = 5; seen[x] before = false |  |
> | 2 | Read 3: new. out = 5 3. | [5, *3*] | x = 3; seen[x] before = false |  |
> | 3 | Read 5 again: seen[5] is true, so it is skipped. | [5, *3*] | x = 5; seen[x] before = true |  |
> | 4 | Read 0: a real value here, and new. out = 5 3 0. | [5, 3, *0*] | x = 0; seen[x] before = false |  |
> | 5 | Read 3 again: skipped. | [5, 3, *0*] | x = 3; seen[x] before = true |  |
> | 6 | Read 8: new. out = 5 3 0 8. | [5, 3, 0, *8*] | x = 8; seen[x] before = false |  |
> | 7 | Read 0 again: skipped. The input ends; the size 4 and the list are printed. | [5, 3, 0, *8*] | x = 0; seen[x] before = true | 4: 5 3 0 8 |

## Pictures

At least 1 concept picture, as the angle says: what it shows, its alt text (what someone who cannot see it needs to know) and
its caption. WebP or PNG, at least 1600 px wide, at most 2 MB, light background, no words inside the picture, no SVG.
A drawing of data (an array, a table of values, a step-by-step walk) is a table or slides, not a picture.

## Code

Every program whole (it compiles and runs as it is), C++ first and then the same program in Java, each block marked
```` ```cpp run ```` / ```` ```java run ```` with its input and output blocks after it (WRITER-GUIDE §7).
The lesson on the page now runs these; keep what is good:

- cpp: worked example 1: most common value and reverse, many tests (C++)
- java: worked example 1: most common value and reverse, many tests (Java)
- cpp: worked example 2: best row and weakest column (C++)
- java: worked example 2: best row and weakest column (Java)
- cpp: worked example 3: remove repeats, keep the order (C++)
- java: worked example 3: remove repeats, keep the order (Java)

The curriculum's notes on the two languages (in Hinglish; the angle says them in English):

- C++: VLA, size() unsigned, global reset.
- Java: ArrayList boxing, Arrays.fill reset, remove(int).

## Quick check

5 questions, 4 options each, one right; each with a one-line "why". Test understanding, not a sentence from the lesson.
The questions on the page now (you may use an idea, in your own words):

- "Print the student who scored the most; if several did, the one who comes first." Which tool?
- Values are 1 to 10^6 and there are 10^4 test cases. How should the count array be handled?
- What is wrong here? ``` for (int i = n - 1; i > 0; i--) cout << a[i] << ' '; ```
- The input is a list of numbers with no count, ending at the end of the input. Which container fits?
- Rotating 8 values left by 1000000000002 is the same as rotating left by:
- In Java, `int[] b = a; b[0] = 7;` What happens to a[0]?

## The problems after this lesson

The learner practises these next (L0: 10, L1: 5). Claude writes them; do not write them. Your examples should
prepare the learner for them without solving one.

- `warehouse-restock` (L0): List Items Whose Total Stock Is Below R
- `seat-swap-requests` (L0): Apply a Sequence of Seat Swaps
- `tallest-in-each-column` (L0): Row of the Largest Value in Each Column
- `longest-calm-stretch` (L0): Longest Block with Small Neighbour Changes
- `top-scorer-per-house` (L1): Top Scorer in Each of H Groups
- `rotate-the-roster` (L0): Rotate Name Lists by a Huge Number of Turns
- `odd-one-out-id` (L0): Find the Number That Appears Only Once
- `grid-corner-sums` (L0): Sum of the Corner Cells of a Grid
- `merge-attendance` (L1): Combine Two Sorted Lists Without Duplicates
- `people-per-hour` (L1): Count Visitors Present in Each Hour
- `clean-the-list` (L0): Remove Negative Readings from an Array
- `same-both-ways-rows` (L0): Count Palindrome Rows in a Grid
- `above-class-average` (L0): Names of Students Scoring Above the Average
- `spiral-walk` (L1): Print a Grid in Clockwise Spiral Order
- `bookshelf-queries` (L1): Add, Take and Count Books on Many Shelves

## SEO

Claude sets the search fields when your lesson comes in (English only: CONTENT-FORMAT §2j). They are here so your title
and first paragraph say the same thing in plain words. Suggest a better title if one comes to you.

<!-- seo:start -->
```yaml
seo_title: "Array revision: patterns, off-by-one bugs and resets"   # 52 characters (at most 60)
seo_description: "Revise arrays the way tests check them: pick the pattern from the story, catch off-by-one and reset bugs, and read the input yourself, in C++ and Java."   # 151 characters (120-155)
seo_keywords: ["array practice","frequency array","off by one error","2d array","dynamic array","c++ vector","java arraylist"]   # 7 (4-8)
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
