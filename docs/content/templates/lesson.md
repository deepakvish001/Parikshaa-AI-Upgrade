---
slug: chapter-slug-from-the-brief
title: "The lesson's title, up to 60 characters"
stage: S1
chapter: chapter-slug-from-the-brief
outcomes:
  - first thing the learner can do after this lesson (start with a verb)
  - second thing the learner can do
---

<!--
The writer's lesson template (docs/content/WRITER-GUIDE.md). Copy this file to <chapter-slug>/lesson.md and replace
every part. Lines between these comment marks are notes for you: delete them or leave them, they never show.
Keep the sections and kinds the brief lists, in its order: `why` first, `summary` last.
-->

## [why] Why this matters

<!-- 2-4 short paragraphs: where the learner meets this (a contest, an interview, real code). No story about yourself. -->

Write here.

## [concept] One idea, in plain words

<!-- One idea per concept section. A small example first, then the rule. Bold the one line to remember. -->

Write here. **The one line to remember goes in bold.**

![What the picture shows, for someone who cannot see it (15-300 characters).](images/picture-name.webp "One line under the picture.")

> [!NOTE]
> A fact worth stopping for.

> [!STEPS]
> 1. **First step**: one line.
> 2. **Second step**: one line.
> 3. **Third step**: one line.

| Column | Column | Column |
|---|---|---|
| value | value | value |

## [example] Worked examples

<!-- Each example under its own ### heading: the problem in 1-2 lines, the thinking, the program in C++ then Java, its
input and output. At most 3 programs (6 code blocks) in a section: a 4th example goes in another [example] section.
Learn shows a section's programs after all its text, each named by the ### heading above it, so write "the program
for Example 1", not "the program below". -->

### Example 1: a short name for it

The problem in one or two lines, and how we think about it.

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

<!-- Slides: when the brief asks for a dry run. The sentence says what the whole walk shows. 5-12 steps. One slides
table in a section, last in it: Learn shows it at the end of the section. Variables as name = value, separated by
"; ". Array as [5, *3*, 5]. Output lines separated by <br>. WRITER-GUIDE §6 has the rest. -->

> [!STEPS]
> Dry run of Example 1 on 3 4: both numbers are read, added, and 7 is printed.
>
> | Step | What happens | Variables | Output |
> |---|---|---|---|
> | 1 | Read `a = 3`. | a = 3 | |
> | 2 | Read `b = 4`. | a = 3; b = 4 | |
> | 3 | Print `a + b = 7`. | a = 3; b = 4 | 7 |

## [note] C++ and Java: what is different

<!-- A short list the learner keeps. Use callouts for the traps. -->

- Write here.

> [!WARNING]
> A mistake that costs marks.

## [misconception] Where people slip

<!-- "Many learners think X. Actually Y, because Z." Each with a tiny example. -->

Many learners think X. Actually Y, because Z.

## [interview] Interview questions

<!-- One line on what the questions test, then 2 or more questions, each with the answer a strong candidate gives
(2-5 sentences). -->

Questions an interviewer asks about this idea.

**Q:** The question an interviewer asks?

**A:** The answer, in 2-5 sentences.

**Q:** A second question?

**A:** Its answer.

## [summary] Cheat sheet

<!-- 5-8 bullets the learner reads the night before a test, then the revision card. -->

- First thing to remember.
- Second thing to remember.

**Card front:** One question that checks the whole lesson?

**Card back:** Its answer in about 3 lines.
