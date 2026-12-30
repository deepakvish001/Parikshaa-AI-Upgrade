# Brief for a content writer: LLD Problems (D0 to D10)

Owner (29 Dec 2026): a whole course of **low-level design**: classes, their relations, clean design, SOLID, the patterns, threads, machine coding, interview rounds. 320 problems, 11 stages, 60 chapters
(`docs/content/curriculum/language-tracks.json`, `"family": "lld"`; plan [LLD-PLAN.md](../learn/LLD-PLAN.md)). You write **one chapter**: all of its problems, one for each `cover` line, in that order. Premium quality.

**Read first, in full:** [compact-example-lld.txt](compact-example-lld.txt) (copy its parts and its style exactly) and [COMPACT-PROBLEM.md](COMPACT-PROBLEM.md) (the parts and the marks; its counts of tests, its `dry` part and its "never name the technique" do not hold here).

**Ours only.** Open no problem site, course or book, and never write from memory of one. A parking lot or a vending machine belongs to everyone; the rules, contract, numbers, words and tests are yours.

## What makes it an LLD problem

- **The learner writes classes to a contract.** The statement gives every class, constructor and method the program calls, what each returns, and what is refused and how. It says nothing of how to build the inside. **A person with only the statement and the starter must be able to write a right solution**: return types, order of lists, what a refused call returns, what happens to a second same call, ties, rounding, unknown names.
- **The tests must notice bad design, not only bad output.** Behind the marks stands the program, and it is where the design is tested. Use at least one of these in every problem where it fits:
  - it has **a class of its own** that implements the learner's interface and hands it in (open/closed, strategy, observer, visitor, factory): an `if` on kinds fails;
  - it **changes a list or object** it gave or got, then asks again (encapsulation, copies, prototype, memento);
  - it hands in **a fake that counts or writes down** each call and prints that (proxy, facade, command, dependency, decorator order);
  - it runs **the same calls on every subclass** (Liskov, repository contracts);
  - it makes **two objects at once** and uses them in turn (no hidden global state).
- **Refactor chapters (D2, D3).** The starter's part holds the working, messy code, in good faith and readable, and the statement asks for a new need it cannot meet; so the starter compiles and fails. Never quote the clean version in the statement. In D10 "The requirement changed" likewise: the working system of 60 to 120 lines, and the new rules.
- A title names what is built and, in D4 to D7, may name the pattern ("Undo and Redo with Commands"). 3 to 8 words, at most 64 characters, Title Case, unlike any other. In D9 and D10 no pattern in the title or the statement.
- The statement's **first sentence is the task**, in bold. Then the contract as a list. Then the rules. Plain short sentences, English a beginner reads once; the Hinglish (Roman, `tum`, technical words in English) says the same with the same `code` words and numbers. About 120 to 220 words, a D9 or D10 system up to 330.

## Form

- Source: `/tmp/ck/<chapter>/<NN>-<slug>.txt`, `NN` and `n:` = the cover line's number. Slugs: `lld-` and 3 to 6 plain words. `level:` = the levels of the card in order (all L0 first, then L1, L2, L3). `rating:` L0 1000, L1 1150, L2 1400 to 1500, L3 1700 to 1850. `topics:` `oop` or `solid`, `design-patterns`, `clean-code`, `machine-coding`, `concurrency`, plus one of your own. `related:` 2 to 4 slugs of your own chapter.
- **Four programs: `py`, `java`, `cpp`, `js`**, the same behaviour in each, natural in each: Python `snake_case` methods and no needless classes; Java 17 with interfaces and `private final`; C++17 with `virtual ~`, `shared_ptr` or `unique_ptr`; JavaScript classes with `#private`. The contract's names are camelCase; the statement gives the Python names where they differ. No C. No records or sealed types needed. One `public class Main` in Java; no `#include` or `import java.util` lines (added for you).
- The mark `#>` / `//>` opens the learner's part with its stub on that one line, ` ~ ` for a new line: the classes with their methods' heads, returning 0, "", an empty list or false, and `// TODO` once. **The starter must compile in Java and C++ and run in all four, and fail.** Given interfaces stand above the mark, the program below it under `// ---- The program around your classes. ----`.
- **Input is `q` and then `q` command lines of words and whole numbers with single spaces**, no JSON, no quotes, no floats: money in whole rupees or paise. Names are `[a-z0-9_-]+`; a text with spaces only as the last thing on a line. Where a method returns a list, print it joined by spaces, `-` when empty. A refused call prints a word the statement names. Prefer results (true/false, a word) to exceptions; when the point is an exception, say its class: Python `ValueError`, Java `IllegalArgumentException`, C++ `invalid_argument`, JavaScript `Error`.
- Never depend on hash order, on time or on randomness. Say the order (of adding, or alphabetical). In JavaScript sort words with plain `sort()`, numbers with `(a, b) => a - b`; Java `/` and `%` on negatives differ from Python's: avoid negatives there.
- **Tests: 18 or more**: samples 2, minimal 1+, boundary 1+, edge 5, `random_small` 5, `random_large` 2, `anti` 2. No `brute` code: leave `code:` out, `brute` describes the straightforward design and its price. `gen` prints valid command files in which the interesting case comes up **often** (names from a pool of 3 to 6, small limits). `valid` checks the form and ranges. Sizes: `q` up to 2000 (300 is fine for a big system).
- **Wrong solutions, in Python as change blocks:** 2 at L0, 3 at L1 and L2, 4 at L3. Each is a **design mistake people make** (asks the class, keeps the caller's list, one shared static, works out too early, undoes in the wrong order), passes sample 1 and is caught by a test. No `TLE` needed.
- `=== classes`: the class diagram in plain text, at most 72 wide and 14 lines, words in English.
- The editorial's parts together 220 to 420 words in each language: `optimal:` says **why this shape of classes**, `mistake:` the design mistake, `last:` one sentence to keep.
- Be brief in code: the reference's learner part 15 to 60 lines (a D9 or D10 system up to 130 in Python), the program around it as short as it can be.

**Chapters in one language** (D8): in C++ `memory: 1024` in `meta`, as every `cc-cpp-` problem has (each thread takes address space; at 256 MB a right answer was a runtime error on staging's judge, though it passed on every other machine: 29 Dec 2026). `py` always, whole, without starter marks when the chapter is in another language (it makes the expected outputs and may be single-threaded); then the chapter's own language with marks. The output may not depend on the threads' order: print sums, sorted results, or what must hold ("sold 40, refused 60, twice 0"). Waits under 50 ms, and no sleeping to make an order; on a given clock, no real time. A wrong solution must fail **every time**, not by luck: make the race certain (the program's own object yields inside the critical part), or let the wrong idea be wrong in one thread too.

**The choice chapter** (`lld-requirements-and-diagrams`): source `/tmp/ck/lld-requirements-and-diagrams.txt`, form [mcq-example.txt](mcq-example.txt) and [SESSION-BRIEF-MCQ.md](SESSION-BRIEF-MCQ.md) ("What a question must be", Core CS), built with `scripts/content-mcq.mjs`; judgement, not vocabulary; diagrams as plain text in a fence.

## How to work: fast

1. `node scripts/content-compact.mjs card <chapter>`, then decide the contracts of all your problems before writing any.
2. Write the files, two or three in one message. Build: `node scripts/content-compact.mjs build /tmp/ck/<chapter>` (writes `content/launch/<D folder>/<chapter>/problems/`; it runs the samples).
3. Check **all your items in one call**, never one by one: `/tmp/lld/check content/launch/<D folder>/<chapter>/problems/*/item.json 2>&1 | grep -vE "^  (checked|warning)" | tail -40` (it waits for a free place on a machine many share; give the call a timeout of 600000 ms). Mend the source, build, check only what failed.
4. Done when every item says PASS. Read each statement once more as a learner with only the starter in hand, and mend what is not said.

**Rules of work.** Write only in `/tmp/ck/<chapter>…`; the build writes your chapter's folder. No git command, no build of the packages, no install, no change to scripts or docs, no other agents, no question back: decide. Never print whole files; pipe through `tail`. Reply in at most 5 lines: how many PASS, the slugs, what you trust least.
