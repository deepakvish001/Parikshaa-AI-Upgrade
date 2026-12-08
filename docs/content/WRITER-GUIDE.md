# Writer guide: how to write a Parikshaa lesson

For the writers who write Parikshaa's lessons (owner decision 11, 3 Dec 2026; tracker 142w). Read it once. For each
chapter you also get a **brief** ([briefs/](briefs/)) that says what that lesson needs. Copy the two files in
[templates/](templates/) and write.

You write **lessons only**, in **English**. Claude writes the practice problems and their editorials, makes the
Hinglish version of your lesson, sets the search (SEO) fields, checks everything and puts it on the site.

## 1. Who reads your lesson

Indian students and early-career developers. Some have never written a program; by the end of the course they
clear coding interviews and contests. They read on a phone, often late at night, often in their
second language. So the lesson must be **the best on the topic, and simple**. Simple is harder than clever: every line
must earn its place.

## 2. What you hand in

One folder per chapter, named after the chapter's slug (the brief gives it). Zip it or share the folder.

```
dohraao-decisions/
  lesson.md          the lesson (templates/lesson.md)
  quiz.md            the quick check (templates/quiz.md)
  images/
    ladder.webp      every picture the lesson shows
    number-line.png
```

Nothing else: no Word files, no PDFs, no links to a drive inside the text.

## 3. The lesson file

`lesson.md` starts with a short header (front matter), then the sections.

```markdown
---
slug: dohraao-decisions
title: "Revision 2: decisions"
stage: S1
chapter: dohraao-decisions
outcomes:
  - make a decision table for a problem with many conditions
  - check conditions at 0, at equal values and at every threshold
---

## [why] Why revision makes it stick

Text...
```

- `slug` and `chapter` are the chapter's slug from the brief. Never change them: they are the page's address.
- `title`: the lesson's title, plain words, up to 60 characters.
- `stage`: from the brief (`S0` to `S5`).
- `outcomes`: 2 to 6 lines. Each finishes the sentence "After this lesson the learner can ...", so each starts with a
  verb. The brief gives a first version.
- Each section starts with `## [kind] Heading`. The kinds, and their order, are in the brief. Inside a section you may
  use `###` sub-headings.

| Kind | What it is | How Learn shows it |
|---|---|---|
| `why` | Always first. Where this shows up: a contest, an interview, real code | the opening of the lesson |
| `concept` | One idea each, with a small example | a normal section |
| `example` | Worked examples: problem, thinking, program, output | a normal section with code tabs |
| `note` | A short list to keep: traps, differences, rules | a normal section |
| `misconception` | "Many learners think X. Actually Y, because Z." | the red "where people slip" card |
| `interview` | 2 or more questions with the answer a strong candidate gives | the "Interview angle" card |
| `summary` | The cheat sheet and the revision card. Always last | the yellow "Cheat sheet" card |

**Words.** The brief gives the total (about 2,500 for most chapters) and a number per section. Code, inputs and outputs
are not counted. Long is good only when every part teaches: more worked examples, more mistakes shown, never the same
point twice.

**The interview section** starts with one line of its own (what the questions test), then the questions and answers:

```markdown
Questions an interviewer asks about ordering conditions.

**Q:** Why check the "all equal" case before "two equal"?

**A:** Because the ladder stops at the first true condition. "All equal" is also "two equal", so if the two-equal
check comes first, the all-equal case never prints.
```

**The summary section** ends with the revision card: one question and a 3-line answer.

```markdown
**Card front:** How do you solve a problem with many cases without missing one?

**Card back:** Make a decision table first: one row per case. Check every input lands in exactly one row. Then
write the ladder in the table's order.
```

## 4. How to write: simple and the best

1. **Short sentences.** One idea in a sentence. Most sentences under 20 words.
2. **Everyday words.** "Use", not "utilise". "Start", not "commence". "Help", not "facilitate". If a technical word is
   needed, explain it the first time ("an *index* is the box's number").
3. **Show, then tell.** A small example first, then the rule. Then a second example that is a little harder.
4. **Bold the one line to remember** in each section. Only one or two per section.
5. **Talk to the learner:** "you", "let's". Friendly, never childish.
6. **Numbers as digits:** "3 students", not "three students". (The Hinglish version must have the same numbers.)
7. **Our own examples.** Indian everyday life: a chai stall, a metro card, a hostel mess, a cricket score. Our own
   names and numbers. Never copy a sentence, an example or a picture from a book, a course or another website.
8. **No stories about yourself** ("When I was at Google..."). The lesson speaks for the course, not for one person.
9. **No links to other problem or course sites** (LeetCode, GeeksforGeeks, HackerRank, Codeforces and the like). The
   checks refuse them. Links only to reference docs: cppreference.com, docs.oracle.com, docs.python.org,
   developer.mozilla.org, www.postgresql.org, cp-algorithms.com.
10. **Words the checks refuse** because they sound machine-made: "delve", "tapestry", "in today's fast-paced",
    "it's worth noting", "embark on", "unlock the power", "game-changer", "seamlessly", "in the realm of".
11. **Be exact.** Every number in an example is right. Every program prints what you say it prints.
12. **Every chapter in both C++ and Java.** When the two differ (a type, a library call, a trap), say so in a short
    "C++ and Java" part.

## 5. Callouts and step cards

A callout is a box beside the text. Start a line with `> [!NAME]` and put the text on the lines after it, each
starting with `> `.

```markdown
> [!NOTE]
> `if (x = 5)` is not a comparison: it puts 5 in `x` and is always true.

> [!TIP]
> In an interview, say the edge cases out loud before you write the ladder.

> [!WARNING]
> Never compare two Java strings with `==`. Use `.equals()`.
```

| Callout | Use it for |
|---|---|
| `[!NOTE]` | a fact worth stopping for |
| `[!TIP]` | a habit or a trick that saves time |
| `[!WARNING]` | a mistake that costs marks |
| `[!SUMMARY]` | a small cheat sheet inside a long section |

The `misconception`, `interview` and `summary` sections become their cards by themselves: do not put their whole text
in a callout. Inside a callout: sentences, lists, tables and `code` words; never a whole program.

**Step cards** show steps that belong together (the 4 checks of a valid triangle, the 3 parts of a loop). A numbered
list inside `[!STEPS]`, each item `**Title**: one line`:

```markdown
> [!STEPS]
> 1. **Read**: read the 3 sides.
> 2. **Check it is a triangle**: each side is less than the sum of the other two.
> 3. **Count equal sides**: 3 equal, 2 equal or none.
> 4. **Print**: the name of the case.
```

## 6. Slides: a dry run, step by step

When the brief asks for slides, walk the main example one step at a time. Learn plays it like a slideshow (back, play,
next) and can also show it as a table. Write it as `[!STEPS]` with a sentence and a table:

```markdown
> [!STEPS]
> Dry run of the courier charge for 1100 grams: above 500, so 3 started blocks of 250 grams, and the cost 85.
>
> | Step | What happens | Variables | Output |
> |---|---|---|---|
> | 1 | Read `weight = 1100` grams. | weight = 1100 | |
> | 2 | Is 1100 <= 500? No, so take the else. | weight = 1100 | |
> | 3 | `extra = 1100 - 500 = 600` grams above the base. | weight = 1100; extra = 600 | |
> | 4 | Started blocks: `(600 + 249) / 250 = 3`. | weight = 1100; extra = 600; blocks = 3 | |
> | 5 | `cost = 40 + 3 × 15 = 85`, and it is printed. | weight = 1100; extra = 600; blocks = 3; cost = 85 | 85 |
```

- **One slides table in a section.** Learn shows it at the end of its section, after the text and the programs, so
  put it last in the section and let the text lead to it. A second walk goes in another section.
- The sentence before the table says what the whole walk shows. Someone who cannot see the slides hears it.
- `Step`: 1, 2, 3 ... (5 to 12 steps). `What happens`: one short sentence for that step.
- `Variables`: every variable's value **after** the step, as `name = value`, the pairs separated by `; ` (a
  semicolon): `i = 2; total = 7`. A value may have commas: `p = (1, 2); q = (3, 4)`.
- `Array` (when there is one): the values in square brackets, separated by commas, the box being looked at in stars:
  `[5, *3*, 5, 0]`. Two arrays? Two columns, each named: `Array: marks`, `Array: seen`.
- `Stack` (for function calls): bottom to top, `[main, sum(3, 4)]`. `Queue`: front first, `[ready, 16]`.
- `Grid` (a 2D array): one row in square brackets per line, rows separated by `<br>`, the box being looked at in
  stars, boxes already visited in underscores: `[_1_, _2_, 3]<br>[4, *5*, 6]`.
- `Output`: everything printed so far; lines separated by `<br>`: `5 3<br>size 2`.
- When a value is itself a comma, a bracket, a space or nothing, or has spaces at its start or end (a line of a star
  pattern), put it in backticks: ``[`,`, ` `, x]``, `` `  *` ``. A `|` is written `\|`.
- Leave a cell empty when nothing is there yet.
- **The walk your brief shows.** If you keep its steps and values and only make the sentences better, the page keeps
  what it shows beyond a table (cells marked done, pointers). A section whose visual you want to keep exactly as the
  page has it now (a decision table, a walk) gets a line `<!-- keep visual -->` instead of a table.

## 7. Code that runs

Every program is **whole**: it compiles and runs as it is, with `main`, the includes and the input reading. Put it
right after the example it solves, under that example's `###` heading: C++ first, then the **same** program in Java.
Mark each block `run`, and give what it reads and what it prints:

````markdown
```cpp run
#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    cout << a + b << "\n";
    return 0;
}
```

```java run
import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        int a = in.nextInt();
        int b = in.nextInt();
        System.out.println(a + b);
    }
}

// Reads numbers and words from the input. You do not need to change it.
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st = new StringTokenizer("");

    String next() {
        try {
            while (!st.hasMoreTokens()) {
                String line = br.readLine();
                if (line == null) return null;
                st = new StringTokenizer(line);
            }
        } catch (IOException e) {
            throw new RuntimeException(e);
        }
        return st.nextToken();
    }

    int nextInt() { return Integer.parseInt(next()); }
    long nextLong() { return Long.parseLong(next()); }
    double nextDouble() { return Double.parseDouble(next()); }
}
```

```input
3 4
```

```output
7
```
````

- Java: the class is `Main`, with no `package` line. Read input with the course's `In` class, copied as it is at the
  end of the program (it is in [templates/lesson.md](templates/lesson.md)): learners meet the same class in every
  chapter and in the practice problems.
- The `input` block is what the program reads; leave it out when it reads nothing. The `output` block is exactly what
  it prints. We run every program, in both languages, and it must print exactly that.
- A short piece that is not a whole program (one line to point at) has no `run`: ` ```cpp `.
- Keep programs short: the idea, not a framework. **At most 3 programs in a section** (6 code blocks: each in C++ and
  Java). A fourth worked example goes in another `[example]` section; the brief says how many.
- **Where they show.** For now Learn shows a section's programs after all of its text, in the order you wrote them,
  each with what it prints, and each named by the `###` heading above it ("Example 2: the courier charge, C++"). So
  give every worked example its own `###` heading, and do not write "the program below": write "the program for
  Example 2". C++ and Java show one after the other (tabs come later).

## 8. Pictures

Use a picture when it explains an idea better than words: a staircase for an if-else ladder, boxes in a row for an
array, a number line for boundaries. **At least 1 picture in every lesson**; the brief says which.

```markdown
![An if-else ladder drawn as a staircase: the learner walks down and stops at the first step whose condition is true.](images/ladder.webp "The ladder stops at the first true condition.")
```

- Put the picture alone in its paragraph: `![alt](images/file.webp "caption")`.
- **Alt text** (15 to 300 characters): what someone who cannot see the picture needs to know. Not "picture of ..." and
  not the answer to a question.
- **Caption** (up to 300 characters): one line under the picture.
- **File**: WebP or PNG, **at least 1600 px wide**, at most 2 MB, in `images/`, a lowercase name with dashes
  (`number-line.webp`). Light background. **No SVG**, no animation.
- **No words inside the picture.** Words go in the caption, so they can be translated. Numbers and code symbols inside
  are fine.
- Our own drawings only: no screenshots of other sites, books or apps, no real company logos.
- A drawing of data (an array's values, a table of results, a walk through steps) is not a picture: write it as a table
  or as slides (§6), which Learn draws and translates.

## 9. Tables

Plain Markdown tables, with a header row. At most 5 or 6 columns, so they fit on a phone. No merged cells.

```markdown
| Case | Condition | Example | Prints |
|---|---|---|---|
| all equal | `a == b && b == c` | 4 4 4 | Equilateral |
```

## 10. The quick check (`quiz.md`)

The number of questions is in the brief (3 to 5). Each has 4 options, exactly one right, and a short "why".

```markdown
## 1. Sides 4 4 4. A ladder checks "two equal" before "all equal". What does it print?

- [ ] Equilateral
- [x] Isosceles
- [ ] Scalene
- [ ] Not a triangle

**Why:** The ladder stops at the first true check. 4 4 4 has two equal sides, so "two equal" is true first.
```

- Test understanding: predict an output, spot the bug, choose the right tool. Not "which sentence did the lesson say".
- Each wrong option is a mistake a learner really makes.
- Numbers as digits; code in backticks.

## 11. What happens after you hand it in

1. Your folder goes through the checks ([INTAKE.md](INTAKE.md)): the sections and their kinds, the words, every program
   run in C++ and Java, the pictures' size and alt text, links, the words the checks refuse.
2. If something is missing or wrong, you get a short list of fixes. Fix those lines only.
3. The Hinglish version is made (the same two files, `lesson.hg.md` and `quiz.hg.md`, with the words in Hinglish), the
   search fields are set (title, description, keywords), and the lesson goes on the staging site. You can see it there
   before it goes live.

## 12. Checklist before you hand it in

- [ ] The folder is named after the chapter; it has `lesson.md`, `quiz.md` and `images/`.
- [ ] The front matter has `slug`, `title`, `stage`, `chapter` and 2-6 `outcomes`.
- [ ] Every section of the brief, in order, each starting `## [kind] Heading`; `why` first and `summary` last.
- [ ] About the brief's number of words. Short sentences, everyday words, numbers as digits.
- [ ] The interview section has one line of its own, then 2 or more `**Q:**` / `**A:**` pairs; the summary ends with the
      card front and back.
- [ ] Slides as a `[!STEPS]` table when the brief asks: at most 1 in a section, last in it.
- [ ] Every program is whole, in C++ and in Java, marked `run`, with its `input` and `output`, and you ran it.
- [ ] At most 3 programs (6 code blocks) in a section; every worked example under its own `###` heading.
- [ ] At least 1 picture: WebP or PNG, 1600 px wide or more, alt text and a caption, no words inside, no SVG.
- [ ] `quiz.md` has the brief's number of questions, 4 options each, one `[x]`, and a "why".
- [ ] No links to other problem or course sites; nothing copied; no story about yourself.
