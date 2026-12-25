# Language tracks: C, C++, Java, Python (plan, 25 Dec 2026)

Status: **written** (owner, 25 Dec 2026: "charo track banao"). Tracker row 156. Chapters: `docs/content/curriculum/language-tracks.json`; the writers' brief: [SESSION-BRIEF-LANGUAGES.md](SESSION-BRIEF-LANGUAGES.md).

A learner who has never programmed picks one language, learns it by solving problems up to placement level, then goes on to
DSA (S4 to S8, 1,426 problems) and competitive programming (S9 to S13, 1,571). Someone who finished a language track skips S0 to S3.

| Track | Reused | New | Total |
|---|---|---|---|
| C | 200 | 120 | 320 |
| C++ with the STL | 300 | 160 | 460 |
| Java with Collections | 300 | 170 | 470 |
| Python with its standard library | 270 | 150 | 420 |
| **New to write** | | **600** | |

## Part A: the base, the same 200 problems in every track (reused from S0 to S2, which hold 630)

First programs and errors 20 → variables, input, arithmetic 35 → decisions 20 → loops and patterns 45 → functions 20 → arrays 30 →
strings 20 → first recursion 10. Every one already has C, C++, Java and Python solutions and tests.

C++, Java and Python also reuse problems of S3 (containers, sorting with comparators, sets and maps, queues and heaps, classes, fast
input, language pitfalls: 150 there): 100 for C++ and Java, 70 for Python.

## Part B: new problems, in one language only

**C (120)**: formats, types, sizes, casts 12 → pointers, pointer arithmetic, arrays 22 → strings by hand and `string.h` 18 → structs,
unions, bit fields 14 → `malloc` to `free`, dynamic and 2-D arrays 18 → linked list, stack, queue by hand 16 → function pointers, `qsort`,
`void *` 10 → preprocessor, storage classes, bits 10.

**C++ (160)**: references, overloading, namespaces 12 → classes, constructors, destructors, static, const 22 → inheritance, virtual,
abstract 18 → operator overloading, copy and move 16 → RAII, smart pointers, exceptions 16 → templates 14 → the STL in depth: iterators,
invalidation, comparators, every container 34 → algorithms and lambdas 18 → modern C++ 10.

**Java (170)**: strings, `StringBuilder`, wrappers 16 → classes, constructors, static 20 → inheritance, interfaces, polymorphism 22 →
`equals`/`hashCode`, immutability, enums, records 14 → exceptions 12 → generics 12 → Collections in depth: list, set, map, queue, tree map,
linked hash map, iterators, comparators 40 → lambdas, streams, `Optional` 20 → threads and concurrency 14.

**Python (150)**: strings, slicing, formatting 16 → list, tuple, dict, set, comprehensions 26 → functions, closures, `*args`, scope 16 →
iterators and generators 14 → classes, special methods, dataclasses 22 → decorators, context managers 12 → exceptions, parsing text 10 →
`collections`, `itertools`, `functools`, `heapq`, `bisect` 26 → `re`, `datetime`, `math`, `json`, `decimal` 8.

## How the platform holds them

1. A manifest's `reuse` puts live problems into a second track's modules, at the import's end (`prep-store.ts` `reuseProblems`).
2. A problem may be in one language: its own reference, and a Python program beside it that makes the expected outputs.
3. The judge compares output, so it can not see whether a class or a pointer was used. The new problems give the program around a class or
   function the learner writes, so the feature is what makes it work.

Not in it: NumPy and pandas (the runner has the standard library only), lessons (the owner writes them).
