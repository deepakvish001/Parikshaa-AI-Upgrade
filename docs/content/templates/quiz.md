<!--
The quick check template (docs/content/WRITER-GUIDE.md §10). Copy it to <chapter-slug>/quiz.md. The brief says how
many questions (3-5). Each: 4 options, exactly one marked [x], and a short "why". Lines between these comment marks
never show.
-->

## 1. The first question: predict an output, spot a bug, or choose a tool?

- [ ] a wrong option: a mistake learners really make
- [x] the right option
- [ ] a second wrong option
- [ ] a third wrong option

**Why:** One to three sentences: why the right option is right, and the mistake behind the most tempting wrong one.

## 2. The second question, which may show code:

```cpp
int x = 7;
if (x = 5) cout << "five";
```

What does it print?

- [x] `five`
- [ ] nothing
- [ ] `7`
- [ ] it does not compile

**Why:** `x = 5` puts 5 in `x`, and 5 counts as true, so the line prints `five`. Use `==` to compare.

## 3. The third question?

- [ ] first option
- [ ] second option
- [x] third option
- [ ] fourth option

**Why:** The reason.
