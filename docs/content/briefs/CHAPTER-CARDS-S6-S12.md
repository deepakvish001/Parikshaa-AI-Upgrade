# Chapter cards: S6 to S13

<!-- Made by scripts/content-chapter-cards.mjs from docs/content/curriculum/dsa-cp.json (and the S0-S8 problem slugs in content/launch). Do not edit by hand: run the script again (`--check` says when the data moved on). -->

Owner ke liye: har chapter ka ek block. Bahar ke AI ko naya chapter banwana ho to us chapter ka poora code box copy karke
prompt P6 (ek naya DSA problem) ya P6b (chapter ka lesson aur quiz) ke INPUT me paste karo:
[CONTENT-PROMPTS.md](../../learn/launch/CONTENT-PROMPTS.md). Module ka English title (placement.module) abhi Claude ka sujhaav hai;
stage ka manifest banate waqt wahi rehta hai jab tak owner badalne ko na kahe.

| Stage | Chapters | Problems | L0 | L1 | L2 | L3 | L4 | Quiz MCQs | Lesson words |
|---|---|---|---|---|---|---|---|---|---|
| S6 | 23 | 308 | 4 | 84 | 185 | 35 | 0 | 146 | 49,350 |
| S7 | 16 | 231 | 0 | 68 | 125 | 38 | 0 | 101 | 34,450 |
| S8 | 23 | 135 | 0 | 0 | 86 | 49 | 0 | 161 | 49,200 |
| S9 | 23 | 277 | 0 | 21 | 181 | 75 | 0 | 140 | 48,000 |
| S10 | 35 | 462 | 0 | 0 | 117 | 345 | 0 | 208 | 79,200 |
| S11 | 39 | 432 | 0 | 0 | 0 | 416 | 16 | 205 | 89,400 |
| S12 | 5 | 100 | 0 | 0 | 18 | 72 | 10 | 30 | 8,300 |
| S13 | 21 | 300 | 0 | 0 | 0 | 116 | 184 | 105 | 50,400 |
| **All** | **185** | **2,245** | **4** | **173** | **712** | **1,146** | **210** | **1096** | **408,300** |

## S6: DSA 3: trees, BST, trie aur graphs

Target: CF 1300-1700 · interview medium-hard (onsite).

### S6 module 1: Binary trees (`s6-binary-trees`)

#### `tree-basics-traversals`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S6 · tree-basics-traversals
stage: S6, DSA 3: trees, BST, trie aur graphs
stage target: CF 1300-1700 · interview medium-hard (onsite)
module: s6-binary-trees (module 1 of 5 in S6); curriculum title: Binary trees
placement.module (English, use exactly): Binary trees
chapter: tree-basics-traversals (chapter 1 of 6 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Binary tree: parichay aur traversals (pre, in, post)
position base: 0 (the lesson at position 0; its problems at 1-13, easiest first)
problems: 13 = L0 2 (easy) · L1 8 (easy) · L2 3 (medium)
problem positions by level: L0 at 1-2 · L1 at 3-10 · L2 at 11-13
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1100-1400 (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: yes
prerequisites (chapter slugs): recursion-tree-and-leap-of-faith, linked-list-basics
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- kth-call-in-tree (S5, L2): "Argument of the K-th Call in a Recursion" · topics: recursion · patterns: recursion-tree, leap-of-faith, call-count
- boss-chain-depths (S5, L2): "Depth of Every Employee Below Top Bosses" · topics: recursion, arrays · patterns: leap-of-faith, deep-recursion, memoization
- bead-necklace-count (S5, L2): "Count Red Beads in a Recursive String" · topics: recursion, divide-and-conquer · patterns: leap-of-faith, recursion-tree, halving, call-count
- watch-roster-rotate (S5, L1): "Rotate a Linked List Right by K Places" · topics: linked-list · patterns: traversal, tail-pointer, insert-delete
- abacus-digit-chains (S5, L1): "Add Two Numbers Stored as Reversed Digit Lists" · topics: linked-list · patterns: traversal, tail-pointer, dummy-node
- recheck-copies-first (S5, L1): "Move Values Below X to the List Front" · topics: linked-list · patterns: dummy-node, tail-pointer, traversal
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Tree ke shabd (root, leaf, height, depth) batana
- Level-order input (−1 = null) se tree banana
- Preorder, inorder, postorder recursion se likhna
- Traversal ka dry run call stack ke saath karna
lesson: about 2,300 words of English and as many of Hinglish; 11 sections; 5 worked examples (each a whole program in C++ and in Java); 10 quiz questions (5 of them revise the previous stage); dry-run slides: yes, at least 1
previous stage, for the 5 revision questions: S5, DSA 2: recursion, backtracking, linked list, stack-queue, heaps aur greedy; its modules: Recursion, backtracking and divide and conquer · Linked lists · Stack, queue and monotonic structures · Priority queue patterns and greedy II · The S5 ladder; its chapters: recursion-tree-and-leap-of-faith, subsets-and-subsequences, permutations-and-combinations, backtracking-with-pruning, merge-sort-and-inversions, quick-sort-and-quickselect, dohraao-recursion-and-backtracking, pointers-and-references, linked-list-basics, linked-list-fast-slow, linked-list-reversal, doubly-and-circular-lists, stack-applications, queue-deque-applications, expression-evaluation, monotonic-stack, monotonic-deque, amortized-and-recurrence-analysis, dohraao-lists-and-stacks, priority-queue-patterns, intervals, greedy-with-sorting-and-heap, ladder-1200-1400
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori hai
 2. concept: Tree kya hai
 3. concept: Input se tree banana
 4. concept: Teen traversals
 5. concept: Call stack ke saath dry run
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Aam galtiyan aur galat-fehmiyan
10. interview: Interview aur contest me kaise aata hai
11. summary: Saar aur revision card
C++ notes (Hinglish): struct TreeNode { int val; TreeNode *left, *right; }; new; practice me leak chalta hai.
Java notes (Hinglish): class TreeNode { int val; TreeNode left, right; }; line jaisa (skewed) tree StackOverflow de sakta hai.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S6/tree-basics-traversals/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `heap-internals`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S6 · heap-internals
stage: S6, DSA 3: trees, BST, trie aur graphs
stage target: CF 1300-1700 · interview medium-hard (onsite)
module: s6-binary-trees (module 1 of 5 in S6); curriculum title: Binary trees
placement.module (English, use exactly): Binary trees
chapter: heap-internals (chapter 2 of 6 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Heap andar se: binary heap, heapify, heap sort
position base: 100 (the lesson at position 100; its problems at 101-109, easiest first)
problems: 9 = L1 6 (easy) · L2 3 (medium)
problem positions by level: L1 at 101-106 · L2 at 107-109
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1100-1400 (spread evenly; the lower levels in the lower half)
asked in interviews: medium · ICPC: yes
prerequisites (chapter slugs): tree-basics-traversals, stack-queue-deque-pq-apis
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- family-branches-own-coins-cover-gap (S6, L2): "Nodes Whose Value Covers the Subtree Sum Gap" · topics: trees, recursion · patterns: postorder, subtree-sum
- next-dead-end-village-on-the-round (S6, L2): "Next Leaf After a Node in Inorder" · topics: trees, arrays · patterns: inorder, precomputation
- salary-not-below-boss-average (S6, L2): "Nodes Not Below Their Ancestors' Average" · topics: trees, recursion · patterns: preorder, path-state
- last-stone-heap (S3, L1): "Weight Left After Smashing the Two Heaviest" · topics: heap, priority-queue, simulation · patterns: repeated-max-extraction
- merge-sorted-streams (S3, L1): "Merge Many Sorted Lists Into One" · topics: heap, priority-queue, merging · patterns: k-way-merge
- rotate-queue-k (S3, L1): "Run Rotate, Remove and Add Commands on a Queue" · topics: queue, deque, simulation · patterns: rotation-mod-size
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Array me complete binary tree (parent, child index) samjhe
- Sift up/down se insert/extract O(log n) likhe
- Build heap O(n) kyun, samjhe
- Heap sort likhe aur priority queue khud banaye
lesson: about 2,100 words of English and as many of Hinglish; 14 sections; 4 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori: kahan kaam aata hai
 2. concept: Complete binary tree array me
 3. concept: Heap property
 4. concept: Insert: sift up
 5. concept: Extract: sift down
 6. concept: Build heap O(n)
 7. concept: Heap sort
 8. concept: Library PQ se milan
 9. example: Hal kiye udaharan (C++ aur Java)
10. concept: Dry run: kadam-kadam (visual)
11. note: C++ aur Java: kya alag hai
12. misconception: Aam galtiyan aur galat-fehmiyan
13. interview: Interview aur contest me kaise aata hai
14. summary: Saar aur revision card
C++ notes (Hinglish): `make_heap`/`push_heap`/`pop_heap` vector par; `priority_queue` andar yahi karta hai.
Java notes (Hinglish): `PriorityQueue` andar array heap; `remove(Object)` O(n); iterator sorted order nahi deta.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S6/heap-internals/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `level-order-and-views`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S6 · level-order-and-views
stage: S6, DSA 3: trees, BST, trie aur graphs
stage target: CF 1300-1700 · interview medium-hard (onsite)
module: s6-binary-trees (module 1 of 5 in S6); curriculum title: Binary trees
placement.module (English, use exactly): Binary trees
chapter: level-order-and-views (chapter 3 of 6 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Level order, iterative traversals aur views
position base: 200 (the lesson at position 200; its problems at 201-214, easiest first)
problems: 14 = L1 4 (easy) · L2 10 (medium)
problem positions by level: L1 at 201-204 · L2 at 205-214
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1200-1500 (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: yes
prerequisites (chapter slugs): tree-basics-traversals, queue-deque-applications
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- family-branches-own-coins-cover-gap (S6, L2): "Nodes Whose Value Covers the Subtree Sum Gap" · topics: trees, recursion · patterns: postorder, subtree-sum
- next-dead-end-village-on-the-round (S6, L2): "Next Leaf After a Node in Inorder" · topics: trees, arrays · patterns: inorder, precomputation
- salary-not-below-boss-average (S6, L2): "Nodes Not Below Their Ancestors' Average" · topics: trees, recursion · patterns: preorder, path-state
- washing-machine-turns (S5, L2): "Finish Times Under Round-Robin Turns" · topics: queue · patterns: round-robin, simulation
- carrom-turn-queue (S5, L2): "Round-Robin Turns with Players Leaving" · topics: queue · patterns: round-robin, amortized-analysis, simulation
- mess-line-about-turn (S5, L2): "Deque with Reverse and Index Queries" · topics: deque, queue · patterns: deque, circular-buffer
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Queue se level-order aur har level alag nikaalna
- Stack se iterative inorder/preorder likhna
- Left/right/top/bottom view nikaalna
- Zigzag aur vertical order banana
lesson: about 2,200 words of English and as many of Hinglish; 11 sections; 4 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori hai
 2. concept: Level order
 3. concept: Iterative traversals
 4. concept: Views
 5. concept: Zigzag aur vertical
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Aam galtiyan aur galat-fehmiyan
10. interview: Interview aur contest me kaise aata hai
11. summary: Saar aur revision card
C++ notes (Hinglish): queue<TreeNode*>; map<int, vector<int>> vertical ke liye.
Java notes (Hinglish): ArrayDeque<TreeNode>; TreeMap<Integer, List<Integer>>.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S6/level-order-and-views/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `tree-recursion-patterns`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S6 · tree-recursion-patterns
stage: S6, DSA 3: trees, BST, trie aur graphs
stage target: CF 1300-1700 · interview medium-hard (onsite)
module: s6-binary-trees (module 1 of 5 in S6); curriculum title: Binary trees
placement.module (English, use exactly): Binary trees
chapter: tree-recursion-patterns (chapter 4 of 6 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Tree recursion patterns: height, diameter, balance, path sums
position base: 300 (the lesson at position 300; its problems at 301-320, easiest first)
problems: 20 = L1 4 (easy) · L2 14 (medium) · L3 2 (hard)
problem positions by level: L1 at 301-304 · L2 at 305-318 · L3 at 319-320
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1200-1600 (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: yes
prerequisites (chapter slugs): tree-basics-traversals
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- family-branches-own-coins-cover-gap (S6, L2): "Nodes Whose Value Covers the Subtree Sum Gap" · topics: trees, recursion · patterns: postorder, subtree-sum
- next-dead-end-village-on-the-round (S6, L2): "Next Leaf After a Node in Inorder" · topics: trees, arrays · patterns: inorder, precomputation
- salary-not-below-boss-average (S6, L2): "Nodes Not Below Their Ancestors' Average" · topics: trees, recursion · patterns: preorder, path-state
- kth-call-in-tree (S5, L2): "Argument of the K-th Call in a Recursion" · topics: recursion · patterns: recursion-tree, leap-of-faith, call-count
- boss-chain-depths (S5, L2): "Depth of Every Employee Below Top Bosses" · topics: recursion, arrays · patterns: leap-of-faith, deep-recursion, memoization
- bead-necklace-count (S5, L2): "Count Red Beads in a Recursive String" · topics: recursion, divide-and-conquer · patterns: leap-of-faith, recursion-tree, halving, call-count
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Bottom-up recursion (children se jawab lao) likhe
- Diameter aur max path sum me 'global best' pattern lagaye
- Root-to-leaf path sum aur path list nikale
- Balanced, symmetric, same tree jaise checks kare
- Skewed tree par recursion depth ka khatra jaane
lesson: about 2,400 words of English and as many of Hinglish; 14 sections; 4 worked examples (each a whole program in C++ and in Java); 7 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori: kahan kaam aata hai
 2. concept: Template: base, left, right, combine
 3. concept: Height aur depth
 4. concept: Diameter: har node par left + right
 5. concept: Max path sum: global ya pair return
 6. concept: Path sums: upar se state
 7. concept: Symmetric, same, subtree
 8. concept: Skewed tree aur stack overflow
 9. example: Hal kiye udaharan (C++ aur Java)
10. concept: Dry run: kadam-kadam (visual)
11. note: C++ aur Java: kya alag hai
12. misconception: Aam galtiyan aur galat-fehmiyan
13. interview: Interview aur contest me kaise aata hai
14. summary: Saar aur revision card
C++ notes (Hinglish): Recursive lambda: `function<int(TreeNode*)>` (thoda dheema) ya `auto self`; global ans me overflow ka dhyaan.
Java notes (Hinglish): `int[] ans = {0}` ya field; 10^5 gehre skewed tree par `StackOverflowError` (iterative ya thread).
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S6/tree-recursion-patterns/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `tree-paths-and-lca`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S6 · tree-paths-and-lca
stage: S6, DSA 3: trees, BST, trie aur graphs
stage target: CF 1300-1700 · interview medium-hard (onsite)
module: s6-binary-trees (module 1 of 5 in S6); curriculum title: Binary trees
placement.module (English, use exactly): Binary trees
chapter: tree-paths-and-lca (chapter 5 of 6 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Raaste aur LCA (lowest common ancestor)
position base: 400 (the lesson at position 400; its problems at 401-413, easiest first)
problems: 13 = L1 3 (easy) · L2 8 (medium) · L3 2 (hard)
problem positions by level: L1 at 401-403 · L2 at 404-411 · L3 at 412-413
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1300-1700 (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: yes
prerequisites (chapter slugs): tree-recursion-patterns
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- best-borewells-three-pipes-apart (S6, L3): "Largest Sum of Tree Nodes Three Edges Apart" · topics: trees, recursion · patterns: tree-dp, three-states, bottom-up-recursion
- fewest-swaps-to-copy-bead-hanging (S6, L3): "Fewest Child Swaps to Make Two Trees Identical" · topics: trees, recursion · patterns: pair-recursion, flip-match, min-over-choices
- last-stops-with-few-direction-switches (S6, L2): "Count Leaf Paths with at Most K Direction Changes" · topics: trees, recursion · patterns: root-to-leaf, state-carried-down, global-count
- family-branches-own-coins-cover-gap (S6, L2): "Nodes Whose Value Covers the Subtree Sum Gap" · topics: trees, recursion · patterns: postorder, subtree-sum
- next-dead-end-village-on-the-round (S6, L2): "Next Leaf After a Node in Inorder" · topics: trees, arrays · patterns: inorder, precomputation
- salary-not-below-boss-average (S6, L2): "Nodes Not Below Their Ancestors' Average" · topics: trees, recursion · patterns: preorder, path-state
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Root se node tak raasta nikaalna
- Binary tree me LCA dhundhna
- Node se k doori ke saare nodes (parent map) nikaalna
- Parent map aur level-order se 'failne ka samay' (har disha me phailna) nikaalna
lesson: about 2,200 words of English and as many of Hinglish; 11 sections; 4 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori hai
 2. concept: Root se raasta
 3. concept: LCA
 4. concept: k doori
 5. concept: Parent map: tree me upar bhi chalo
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Aam galtiyan aur galat-fehmiyan
10. interview: Interview aur contest me kaise aata hai
11. summary: Saar aur revision card
C++ notes (Hinglish): unordered_map<TreeNode*, TreeNode*> parent.
Java notes (Hinglish): HashMap<TreeNode, TreeNode> parent (identity hash theek).
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S6/tree-paths-and-lca/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `tree-construction-serialization`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S6 · tree-construction-serialization
stage: S6, DSA 3: trees, BST, trie aur graphs
stage target: CF 1300-1700 · interview medium-hard (onsite)
module: s6-binary-trees (module 1 of 5 in S6); curriculum title: Binary trees
placement.module (English, use exactly): Binary trees
chapter: tree-construction-serialization (chapter 6 of 6 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Tree banana aur string me badalna (serialization)
position base: 500 (the lesson at position 500; its problems at 501-513, easiest first)
problems: 13 = L1 3 (easy) · L2 8 (medium) · L3 2 (hard)
problem positions by level: L1 at 501-503 · L2 at 504-511 · L3 at 512-513
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1300-1700 (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: no
prerequisites (chapter slugs): tree-recursion-patterns, hashing-patterns
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- best-borewells-three-pipes-apart (S6, L3): "Largest Sum of Tree Nodes Three Edges Apart" · topics: trees, recursion · patterns: tree-dp, three-states, bottom-up-recursion
- fewest-swaps-to-copy-bead-hanging (S6, L3): "Fewest Child Swaps to Make Two Trees Identical" · topics: trees, recursion · patterns: pair-recursion, flip-match, min-over-choices
- last-stops-with-few-direction-switches (S6, L2): "Count Leaf Paths with at Most K Direction Changes" · topics: trees, recursion · patterns: root-to-leaf, state-carried-down, global-count
- cipher-shift-families (S4, L2): "Group Words That are Letter Shifts of Each Other" · topics: hashing, hash-maps, strings · patterns: signature-key, grouping
- xor-partner-pairs (S4, L2): "Count Pairs with a Given XOR" · topics: hashing, hash-maps, bit-manipulation · patterns: complement-lookup, count-pairs
- best-pair-same-digit-sum (S4, L2): "Largest Pair Sum with Equal Digit Sums" · topics: hashing, math · patterns: group-by-key, best-so-far-per-key
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Inorder + preorder/postorder se tree banana
- Serialize/deserialize karna
- Tree ko list me flatten karna
- Morris traversal (O(1) space) ka idea samajhna
lesson: about 2,350 words of English and as many of Hinglish; 12 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori hai
 2. concept: Do traversals se tree
 3. concept: Serialize
 4. concept: Flatten
 5. concept: Morris traversal
 6. concept: BST ↔ sorted doubly list; N-ary aur parent-pointer trees
 7. example: Hal kiye udaharan (C++ aur Java)
 8. concept: Dry run: kadam-kadam (visual)
 9. note: C++ aur Java: kya alag hai
10. misconception: Aam galtiyan aur galat-fehmiyan
11. interview: Interview me kaise poocha jaata hai
12. summary: Saar aur revision card
C++ notes (Hinglish): Index ke liye map<int,int> (inorder position).
Java notes (Hinglish): HashMap<Integer, Integer>; StringBuilder se serialize.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S6/tree-construction-serialization/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

### S6 module 2: BST, ordered sets and trie (`s6-bst-trie`)

#### `bst-basics`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S6 · bst-basics
stage: S6, DSA 3: trees, BST, trie aur graphs
stage target: CF 1300-1700 · interview medium-hard (onsite)
module: s6-bst-trie (module 2 of 5 in S6); curriculum title: BST, ordered sets aur trie
placement.module (English, use exactly): BST, ordered sets and trie
chapter: bst-basics (chapter 1 of 4 in this module)
chapter title in the curriculum (Hinglish; write your own English title): BST: search, insert, delete, validate, k-th smallest
position base: 0 (the lesson at position 0; its problems at 1-13, easiest first)
problems: 13 = L1 4 (easy) · L2 9 (medium)
problem positions by level: L1 at 1-4 · L2 at 5-13
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1200-1600 (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: yes
prerequisites (chapter slugs): tree-recursion-patterns, binary-search-basics
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- best-borewells-three-pipes-apart (S6, L3): "Largest Sum of Tree Nodes Three Edges Apart" · topics: trees, recursion · patterns: tree-dp, three-states, bottom-up-recursion
- fewest-swaps-to-copy-bead-hanging (S6, L3): "Fewest Child Swaps to Make Two Trees Identical" · topics: trees, recursion · patterns: pair-recursion, flip-match, min-over-choices
- last-stops-with-few-direction-switches (S6, L2): "Count Leaf Paths with at Most K Direction Changes" · topics: trees, recursion · patterns: root-to-leaf, state-carried-down, global-count
- k-closest-stalls (S4, L2): "K Closest Positions to a Point" · topics: binary-search, arrays · patterns: k-closest-elements, binary-search-window-start
- flattened-grid-search (S4, L2): "Search a Grid Sorted Row by Row" · topics: binary-search, matrices · patterns: grid-as-sorted-list, index-to-row-column
- rotated-shelf-search (S4, L2): "Search in a Rotated Sorted Array" · topics: binary-search, arrays · patterns: rotated-sorted-array, find-the-pivot
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- BST me search, insert, delete karna
- BST valid hai ya nahi (range ke saath) jaanchna
- k-th smallest (inorder) nikaalna
- Floor aur ceil nikaalna
lesson: about 2,350 words of English and as many of Hinglish; 12 sections; 4 worked examples (each a whole program in C++ and in Java); 7 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori hai
 2. concept: BST ka niyam
 3. concept: Search aur insert
 4. concept: Delete
 5. concept: Validate aur k-th
 6. concept: BST iterator aur do swapped nodes theek karna
 7. example: Hal kiye udaharan (C++ aur Java)
 8. concept: Dry run: kadam-kadam (visual)
 9. note: C++ aur Java: kya alag hai
10. misconception: Aam galtiyan aur galat-fehmiyan
11. interview: Interview aur contest me kaise aata hai
12. summary: Saar aur revision card
C++ notes (Hinglish): Range ke liye LLONG_MIN/LLONG_MAX (int values ke bounds par).
Java notes (Hinglish): Long.MIN_VALUE/Long.MAX_VALUE bounds.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S6/bst-basics/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `ordered-sets-as-balanced-bst`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S6 · ordered-sets-as-balanced-bst
stage: S6, DSA 3: trees, BST, trie aur graphs
stage target: CF 1300-1700 · interview medium-hard (onsite)
module: s6-bst-trie (module 2 of 5 in S6); curriculum title: BST, ordered sets aur trie
placement.module (English, use exactly): BST, ordered sets and trie
chapter: ordered-sets-as-balanced-bst (chapter 2 of 4 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Library ke balanced BST: set/map, TreeMap aur order statistics
position base: 100 (the lesson at position 100; its problems at 101-111, easiest first)
problems: 11 = L1 3 (easy) · L2 6 (medium) · L3 2 (hard)
problem positions by level: L1 at 101-103 · L2 at 104-109 · L3 at 110-111
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1100-1800 (spread evenly; the lower levels in the lower half)
asked in interviews: medium · ICPC: yes
prerequisites (chapter slugs): bst-basics, ordered-sets-and-maps
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- water-joints-largest-unbroken-branch (S6, L2): "Largest BST Subtree with Consecutive Values" · topics: trees, binary-search-tree · patterns: postorder-summary, bst-validation
- highway-shuttle-covers-most-villages (S6, L2): "Most BST Values Within a Range of Width D" · topics: trees, binary-search-tree, sliding-window · patterns: inorder-traversal, sliding-window
- workshop-rack-one-wrong-stamp (S6, L2): "Which Single Node Change Can Repair a BST" · topics: trees, binary-search-tree · patterns: inorder-traversal, one-change-repair
- k-nearest-after-updates (S3, L2): "K Nearest Values in a Changing Set" · topics: ordered-set, two-pointers · patterns: walk-outward-from-lower-bound, two-neighbour-check
- merge-bookings-online (S3, L2): "Busy Blocks and Seconds After Each Booking" · topics: ordered-map, intervals · patterns: merge-intervals-online, erase-while-iterating
- best-ticket-for-each (S3, L2): "Give Each Family the Costliest Room That Works" · topics: ordered-set, sorting, greedy · patterns: offline-sweep, floor-query
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Red-black tree ka idea (height O(log n)) bina code ke samjhe
- Order statistics (k-th, rank) ke liye C++ PBDS aur Java me do-TreeMap workaround jaane (Fenwick wala tareeka S10 me)
- Sliding median aur dynamic k-th jaise sawaal library se kare
- Set iterator arithmetic ki complexity samjhe
lesson: about 2,200 words of English and as many of Hinglish; 13 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori: kahan kaam aata hai
 2. concept: Self-balancing kyun
 3. concept: Red-black aur AVL: idea
 4. concept: C++: set/map aur PBDS ordered_set
 5. concept: Java: TreeMap/TreeSet ki taaqat aur kami (rank nahi)
 6. concept: Dynamic k-th: do multiset (Fenwick wala tareeka S10 me)
 7. concept: std::distance on set O(n) ka jaal
 8. example: Hal kiye udaharan (C++ aur Java)
 9. concept: Dry run: kadam-kadam (visual)
10. note: C++ aur Java: kya alag hai
11. misconception: Aam galtiyan aur galat-fehmiyan
12. interview: Interview aur contest me kaise aata hai
13. summary: Saar aur revision card
C++ notes (Hinglish): `__gnu_pbds::tree<..., tree_order_statistics_node_update>`: `find_by_order`, `order_of_key`; `less_equal` wali multiset trick ke jaal.
Java notes (Hinglish): TreeMap me rank O(n) (`headMap().size()` ginta hai); rank ke liye compressed values par Fenwick (S10).
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S6/ordered-sets-as-balanced-bst/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `trie-basics`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S6 · trie-basics
stage: S6, DSA 3: trees, BST, trie aur graphs
stage target: CF 1300-1700 · interview medium-hard (onsite)
module: s6-bst-trie (module 2 of 5 in S6); curriculum title: BST, ordered sets aur trie
placement.module (English, use exactly): BST, ordered sets and trie
chapter: trie-basics (chapter 3 of 4 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Trie: prefix ka ped, autocomplete, dictionary
position base: 200 (the lesson at position 200; its problems at 201-210, easiest first)
problems: 10 = L1 3 (easy) · L2 6 (medium) · L3 1 (hard)
problem positions by level: L1 at 201-203 · L2 at 204-209 · L3 at 210
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1200-1600 (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: yes
prerequisites (chapter slugs): tree-basics-traversals, strings-basics
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- family-branches-own-coins-cover-gap (S6, L2): "Nodes Whose Value Covers the Subtree Sum Gap" · topics: trees, recursion · patterns: postorder, subtree-sum
- next-dead-end-village-on-the-round (S6, L2): "Next Leaf After a Node in Inorder" · topics: trees, arrays · patterns: inorder, precomputation
- salary-not-below-boss-average (S6, L2): "Nodes Not Below Their Ancestors' Average" · topics: trees, recursion · patterns: preorder, path-state
- repeated-substring-check (S2, L1): "Smallest Repeating Block of a Word" · topics: strings · patterns: try-every-divisor, modulo-index, helper-function
- version-compare (S2, L1): "Compare Two Version Numbers" · topics: strings · patterns: parse-numbers, two-pointers, part-by-part-compare
- nth-char-queries (S2, L0): "Print the I-th Character for Many Queries" · topics: strings · patterns: string-indexing, range-check, queries
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Trie me insert, search, startsWith likhna
- Prefix aur shabd ki ginti rakhna
- Array[26] vs map children ki memory samajhna
- Autocomplete jaisa sawaal hal karna
lesson: about 2,200 words of English and as many of Hinglish; 11 sections; 4 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori hai
 2. concept: Trie ka idea
 3. concept: Insert aur search
 4. concept: Ginti
 5. concept: Memory
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Aam galtiyan aur galat-fehmiyan
10. interview: Interview aur contest me kaise aata hai
11. summary: Saar aur revision card
C++ notes (Hinglish): Static array pool (int nxt[N][26]) pointers se tez.
Java notes (Hinglish): int[][] nxt = new int[N][26] pool; objects bahut memory lete hain.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S6/trie-basics/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `dohraao-trees`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S6 · dohraao-trees
stage: S6, DSA 3: trees, BST, trie aur graphs
stage target: CF 1300-1700 · interview medium-hard (onsite)
module: s6-bst-trie (module 2 of 5 in S6); curriculum title: BST, ordered sets aur trie
placement.module (English, use exactly): BST, ordered sets and trie
chapter: dohraao-trees (chapter 4 of 4 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Dohraao: binary tree, heap, BST aur trie (timed mini-checkpoint)
position base: 300 (the lesson at position 300; its problems at 301-312, easiest first)
problems: 12 = L1 4 (easy) · L2 8 (medium)
problem positions by level: L1 at 301-304 · L2 at 305-312
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1200-1600 (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: yes
prerequisites (chapter slugs): tree-construction-serialization, tree-paths-and-lca, level-order-and-views, heap-internals, ordered-sets-as-balanced-bst, trie-basics
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- depot-senior-driver-stands-in-middle (S6, L3): "Find Every Parent in an Array's Maximum Tree" · topics: trees, arrays, binary-search · patterns: cartesian-tree, range-maximum, sparse-table
- office-codes-count-matching-charts (S6, L3): "Count Trees Matching a Preorder and Inorder" · topics: trees, dynamic-programming, counting · patterns: preorder-inorder-count, interval-dp
- pipe-logs-end-taps-of-every-joint (S6, L2): "First and Last Inorder Node of Every Subtree" · topics: trees, stack, construction · patterns: inorder-postorder-build, subtree-ends
- trolley-visits-listed-stations-any-end (S6, L3): "Shortest Walk Visiting All Listed Tree Nodes" · topics: trees, graphs · patterns: union-of-paths, parent-map, leave-the-longest-way-open
- whistle-relay-from-many-towers (S6, L3): "Farthest Distance from Each Queried Tree Node" · topics: trees, graphs · patterns: tree-diameter-ends, eccentricity, offline-queries
- three-sisters-least-travel-house (S6, L2): "Meeting Node with the Smallest Total Distance to Three" · topics: trees, recursion · patterns: median-of-three, lowest-common-ancestor, tree-distance
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Bina tag ke tree recursion, level order, BST, heap aur trie me se chunna
- Recursion se kya laut kar aaye (height, sum, pair) ye pehle likhna
- 30 minute ke timed mini-checkpoint me 5/8
lesson: about 1,300 words of English and as many of Hinglish; 10 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori hai: dohraao se yaad pakki
 2. concept: Is hisse me kya seekha (chhota saar)
 3. concept: Pattern pehchaano: kaunsa auzaar kab
 4. example: Mixed worked examples
 5. note: C++ aur Java: jaal ki list
 6. misconception: 10 sabse aam galtiyan
 7. concept: Timed mini-checkpoint: 30 minute ka niyam
 8. interview: Sawaal-jawab (samajh pakki karo)
 9. concept: Practice set ka tareeka (time ke saath)
10. summary: Saar aur revision card
C++ notes (Hinglish): Jaal: nullptr check, gehri recursion (skewed tree), set iterator invalidation.
Java notes (Hinglish): Jaal: null child, Integer == in TreeMap, recursion depth on skewed tree.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S6/dohraao-trees/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

### S6 module 3: Graph basics (`s6-graph-basics`)

#### `graph-representation`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S6 · graph-representation
stage: S6, DSA 3: trees, BST, trie aur graphs
stage target: CF 1300-1700 · interview medium-hard (onsite)
module: s6-graph-basics (module 3 of 5 in S6); curriculum title: Graphs ki neev
placement.module (English, use exactly): Graph basics
chapter: graph-representation (chapter 1 of 6 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Graph: nodes, edges aur memory me rakhna
position base: 0 (the lesson at position 0; its problems at 1-8, easiest first)
problems: 8 = L0 2 (easy) · L1 6 (easy)
problem positions by level: L0 at 1-2 · L1 at 3-8
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1000-1300 (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: yes
prerequisites (chapter slugs): dynamic-arrays, tree-basics-traversals
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- jagged-shelves (S2, L1): "Look Up Items in Rows of Different Lengths" · topics: arrays, vectors · patterns: dynamic-array, list-of-lists, jagged-array, index-check
- sums-of-lines (S2, L1): "Sum Each Line and Find the Largest Day" · topics: arrays, vectors, input-output · patterns: dynamic-array, read-line-by-line, running-maximum, return-a-list
- new-record-highs (S2, L0): "Days That Set a New Record Score" · topics: arrays, vectors · patterns: dynamic-array, running-maximum, return-a-list
- family-branches-own-coins-cover-gap (S6, L2): "Nodes Whose Value Covers the Subtree Sum Gap" · topics: trees, recursion · patterns: postorder, subtree-sum
- next-dead-end-village-on-the-round (S6, L2): "Next Leaf After a Node in Inorder" · topics: trees, arrays · patterns: inorder, precomputation
- salary-not-below-boss-average (S6, L2): "Nodes Not Below Their Ancestors' Average" · topics: trees, recursion · patterns: preorder, path-state
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Adjacency list aur matrix banana
- Directed, undirected aur weighted input padhna
- Degree aur neighbours gin-na
- Kab kaunsi representation chunna
lesson: about 2,000 words of English and as many of Hinglish; 11 sections; 4 worked examples (each a whole program in C++ and in Java); 7 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori hai
 2. concept: Graph kya hai
 3. concept: Adjacency list
 4. concept: Adjacency matrix aur edge list
 5. concept: Kab kaunsa
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Aam galtiyan aur galat-fehmiyan
10. interview: Interview aur contest me kaise aata hai
11. summary: Saar aur revision card
C++ notes (Hinglish): vector<vector<int>> adj(n + 1); weighted: vector<vector<pair<int,int>>>.
Java notes (Hinglish): List<Integer>[] adj = new ArrayList[n + 1]; bahut bade graph ke liye head/next arrays tez.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S6/graph-representation/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `bfs-and-dfs`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S6 · bfs-and-dfs
stage: S6, DSA 3: trees, BST, trie aur graphs
stage target: CF 1300-1700 · interview medium-hard (onsite)
module: s6-graph-basics (module 3 of 5 in S6); curriculum title: Graphs ki neev
placement.module (English, use exactly): Graph basics
chapter: bfs-and-dfs (chapter 2 of 6 in this module)
chapter title in the curriculum (Hinglish; write your own English title): BFS aur DFS: graph me ghoomna
position base: 100 (the lesson at position 100; its problems at 101-114, easiest first)
problems: 14 = L1 8 (easy) · L2 6 (medium)
problem positions by level: L1 at 101-108 · L2 at 109-114
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1100-1500 (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: yes
prerequisites (chapter slugs): graph-representation, queue-deque-applications
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- two-corridor-runs-before-the-bell (S6, L1): "Count Two-Edge Paths Within a Time Limit" · topics: graphs, sorting, two-pointers · patterns: adjacency-list, sort-each-list, two-pointers
- shutters-that-leave-one-way-out (S6, L1): "Count Degree-One Nodes After Each Edge Flip" · topics: graphs, matrices, simulation · patterns: adjacency-matrix, degree-count, incremental-update
- rooms-busier-than-their-neighbours (S6, L1): "Nodes with Degree Above Their Neighbours' Average" · topics: graphs, arrays · patterns: degree-count, adjacency-list, integer-comparison
- washing-machine-turns (S5, L2): "Finish Times Under Round-Robin Turns" · topics: queue · patterns: round-robin, simulation
- carrom-turn-queue (S5, L2): "Round-Robin Turns with Players Leaving" · topics: queue · patterns: round-robin, amortized-analysis, simulation
- mess-line-about-turn (S5, L2): "Deque with Reverse and Index Queries" · topics: deque, queue · patterns: deque, circular-buffer
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- BFS se unweighted shortest distance nikaalna
- DFS recursion aur stack dono se likhna
- Connected components gin-na
- Visited ko sahi jagah mark karna
lesson: about 2,400 words of English and as many of Hinglish; 11 sections; 5 worked examples (each a whole program in C++ and in Java); 7 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori hai
 2. concept: BFS
 3. concept: DFS
 4. concept: Components
 5. concept: Visited kab mark karein
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Aam galtiyan aur galat-fehmiyan
10. interview: Interview aur contest me kaise aata hai
11. summary: Saar aur revision card
C++ notes (Hinglish): Recursive DFS 10^5 depth par aam taur par theek.
Java notes (Hinglish): Line jaisa graph (10^5) par recursive DFS StackOverflow: iterative ya bada-stack thread.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S6/bfs-and-dfs/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `grid-graphs`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S6 · grid-graphs
stage: S6, DSA 3: trees, BST, trie aur graphs
stage target: CF 1300-1700 · interview medium-hard (onsite)
module: s6-graph-basics (module 3 of 5 in S6); curriculum title: Graphs ki neev
placement.module (English, use exactly): Graph basics
chapter: grid-graphs (chapter 3 of 6 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Grid graphs: flood fill, regions, multi-source BFS
position base: 200 (the lesson at position 200; its problems at 201-215, easiest first)
problems: 15 = L1 5 (easy) · L2 8 (medium) · L3 2 (hard)
problem positions by level: L1 at 201-205 · L2 at 206-213 · L3 at 214-215
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1200-1700 (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: yes
prerequisites (chapter slugs): bfs-and-dfs, two-d-arrays
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- all-ferries-run-except-cancelled (S6, L2): "BFS Distances in the Complement of a Directed Graph" · topics: graphs, bfs · patterns: complement-graph, bfs-levels, unvisited-list
- one-way-boat-lines-fewest-boardings (S6, L2): "Fewest Boardings on One-Way Boat Lines" · topics: graphs, bfs · patterns: bfs-shortest-path, implicit-graph, visited-pruning
- cheapest-pass-within-ride-limit (S6, L2): "Smallest Maximum Edge Level Within K Rides" · topics: graphs, bfs, binary-search · patterns: binary-search-on-answer, bfs-shortest-path
- island-cells (S2, L1): "Count Lone Land Cells and Border Land Cells" · topics: arrays, 2d-arrays · patterns: grid-traversal, neighbour-check, bounds-check
- rotate-grid-90 (S2, L1): "Rotate a Grid 90 Degrees Clockwise" · topics: arrays, 2d-arrays · patterns: grid-traversal, index-mapping, rotation
- row-with-most-ones (S2, L1): "Find the Row with the Most Ones" · topics: arrays, 2d-arrays · patterns: row-traversal, staircase-walk, max-of-values
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Grid me connected regions (4/8 direction) gine
- Multi-source BFS se 'sabse paas' doori nikale
- Kinare se jude regions pehchaane
- Grid BFS me extra state (x, y, k) jode
lesson: about 2,300 words of English and as many of Hinglish; 13 sections; 4 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori: kahan kaam aata hai
 2. concept: Grid = graph
 3. concept: Flood fill
 4. concept: Regions ki ginti aur size
 5. concept: Multi-source BFS
 6. concept: Kinare ka trick
 7. concept: State ke saath BFS (chaabi, rukaavat todne ki chhoot)
 8. example: Hal kiye udaharan (C++ aur Java)
 9. concept: Dry run: kadam-kadam (visual)
10. note: C++ aur Java: kya alag hai
11. misconception: Aam galtiyan aur galat-fehmiyan
12. interview: Interview aur contest me kaise aata hai
13. summary: Saar aur revision card
C++ notes (Hinglish): `dist` flat vector; `dx[4], dy[4]`; pehle bounds check.
Java notes (Hinglish): `int[][] dist` + rows par `Arrays.fill`; queue me `x * m + y` encode karo (int[] se sasta).
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S6/grid-graphs/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `trees-as-graphs-cp`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S6 · trees-as-graphs-cp
stage: S6, DSA 3: trees, BST, trie aur graphs
stage target: CF 1300-1700 · interview medium-hard (onsite)
module: s6-graph-basics (module 3 of 5 in S6); curriculum title: Graphs ki neev
placement.module (English, use exactly): Graph basics
chapter: trees-as-graphs-cp (chapter 4 of 6 in this module)
chapter title in the curriculum (Hinglish; write your own English title): CP wale trees: edges se rooted tree, parent, depth, subtree size
position base: 300 (the lesson at position 300; its problems at 301-314, easiest first)
problems: 14 = L1 4 (easy) · L2 8 (medium) · L3 2 (hard)
problem positions by level: L1 at 301-304 · L2 at 305-312 · L3 at 313-314
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1300-1700 (spread evenly; the lower levels in the lower half)
asked in interviews: medium · ICPC: yes
prerequisites (chapter slugs): bfs-and-dfs
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- all-ferries-run-except-cancelled (S6, L2): "BFS Distances in the Complement of a Directed Graph" · topics: graphs, bfs · patterns: complement-graph, bfs-levels, unvisited-list
- one-way-boat-lines-fewest-boardings (S6, L2): "Fewest Boardings on One-Way Boat Lines" · topics: graphs, bfs · patterns: bfs-shortest-path, implicit-graph, visited-pruning
- cheapest-pass-within-ride-limit (S6, L2): "Smallest Maximum Edge Level Within K Rides" · topics: graphs, bfs, binary-search · patterns: binary-search-on-answer, bfs-shortest-path
- two-corridor-runs-before-the-bell (S6, L1): "Count Two-Edge Paths Within a Time Limit" · topics: graphs, sorting, two-pointers · patterns: adjacency-list, sort-each-list, two-pointers
- shutters-that-leave-one-way-out (S6, L1): "Count Degree-One Nodes After Each Edge Flip" · topics: graphs, matrices, simulation · patterns: adjacency-matrix, degree-count, incremental-update
- rooms-busier-than-their-neighbours (S6, L1): "Nodes with Degree Above Their Neighbours' Average" · topics: graphs, arrays · patterns: degree-count, adjacency-list, integer-comparison
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- n-1 edges se adjacency list bana kar kisi bhi root se DFS kar sakta hai
- Subtree size, depth, parent ek DFS me nikal sakta hai
- Do BFS/DFS se tree ka diameter nikal sakta hai
- Recursion ke bina (BFS order ulta) tree process kar sakta hai
lesson: about 2,300 words of English and as many of Hinglish; 12 sections; 4 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: CF ke trees binary nahi, general hote hain
 2. concept: Adjacency list aur parent ko chhod kar DFS
 3. concept: Subtree size, depth, parent
 4. concept: Leaves, centre, diameter
 5. concept: Iterative DFS aur BFS order se bottom-up
 6. concept: Contribution technique: har edge kitni baar
 7. example: Hal kiye udaharan (C++ aur Java)
 8. concept: Dry run: kadam-kadam (visual)
 9. note: C++ aur Java: kya alag hai
10. misconception: Galat-fehmi: 'tree input me edges parent → child kram me aate hain'
11. interview: Interview aur contest me kaise aata hai
12. summary: Saar aur revision card
C++ notes (Hinglish): vector<vector<int>> adj(n); recursive DFS aksar theek, par line tree (depth 2·10^5) par dhyan.
Java notes (Hinglish): ArrayList<Integer>[] dheema: bade n par edge arrays (head[], nxt[], to[]); iterative DFS int[] stack se.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S6/trees-as-graphs-cp/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `cycles-and-bipartite`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S6 · cycles-and-bipartite
stage: S6, DSA 3: trees, BST, trie aur graphs
stage target: CF 1300-1700 · interview medium-hard (onsite)
module: s6-graph-basics (module 3 of 5 in S6); curriculum title: Graphs ki neev
placement.module (English, use exactly): Graph basics
chapter: cycles-and-bipartite (chapter 5 of 6 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Cycle detection aur bipartite graph
position base: 400 (the lesson at position 400; its problems at 401-410, easiest first)
problems: 10 = L1 2 (easy) · L2 7 (medium) · L3 1 (hard)
problem positions by level: L1 at 401-402 · L2 at 403-409 · L3 at 410
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1300-1700 (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: yes
prerequisites (chapter slugs): bfs-and-dfs
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- all-ferries-run-except-cancelled (S6, L2): "BFS Distances in the Complement of a Directed Graph" · topics: graphs, bfs · patterns: complement-graph, bfs-levels, unvisited-list
- one-way-boat-lines-fewest-boardings (S6, L2): "Fewest Boardings on One-Way Boat Lines" · topics: graphs, bfs · patterns: bfs-shortest-path, implicit-graph, visited-pruning
- cheapest-pass-within-ride-limit (S6, L2): "Smallest Maximum Edge Level Within K Rides" · topics: graphs, bfs, binary-search · patterns: binary-search-on-answer, bfs-shortest-path
- two-corridor-runs-before-the-bell (S6, L1): "Count Two-Edge Paths Within a Time Limit" · topics: graphs, sorting, two-pointers · patterns: adjacency-list, sort-each-list, two-pointers
- shutters-that-leave-one-way-out (S6, L1): "Count Degree-One Nodes After Each Edge Flip" · topics: graphs, matrices, simulation · patterns: adjacency-matrix, degree-count, incremental-update
- rooms-busier-than-their-neighbours (S6, L1): "Nodes with Degree Above Their Neighbours' Average" · topics: graphs, arrays · patterns: degree-count, adjacency-list, integer-comparison
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Undirected graph me cycle (parent ke saath) pakadna
- Directed graph me cycle (colors) pakadna
- Bipartite (2 rang) jaanchna
- Odd cycle ka matlab samajhna
lesson: about 2,200 words of English and as many of Hinglish; 11 sections; 4 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori hai
 2. concept: Undirected cycle
 3. concept: Directed cycle
 4. concept: Bipartite
 5. concept: Odd cycle
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Aam galtiyan aur galat-fehmiyan
10. interview: Interview aur contest me kaise aata hai
11. summary: Saar aur revision card
C++ notes (Hinglish): color vector<int>(n, −1).
Java notes (Hinglish): int[] color; Arrays.fill(color, −1).
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S6/cycles-and-bipartite/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `topological-sort`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S6 · topological-sort
stage: S6, DSA 3: trees, BST, trie aur graphs
stage target: CF 1300-1700 · interview medium-hard (onsite)
module: s6-graph-basics (module 3 of 5 in S6); curriculum title: Graphs ki neev
placement.module (English, use exactly): Graph basics
chapter: topological-sort (chapter 6 of 6 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Topological sort: kaam ka kram (DAG)
position base: 500 (the lesson at position 500; its problems at 501-512, easiest first)
problems: 12 = L1 2 (easy) · L2 7 (medium) · L3 3 (hard)
problem positions by level: L1 at 501-502 · L2 at 503-509 · L3 at 510-512
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1100-1800 (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: yes
prerequisites (chapter slugs): cycles-and-bipartite
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- close-one-lane-to-end-every-loop (S6, L3): "Remove One Directed Edge to Break All Cycles" · topics: graphs, depth-first-search, topological-sort · patterns: directed-cycle, cycle-extraction, in-degree-peeling
- peon-in-the-room-at-the-exact-minute (S6, L2): "Walk Ending at Node R at Time T" · topics: graphs, breadth-first-search · patterns: bfs-on-states, parity, odd-cycle
- shortest-courier-round-from-the-depot (S6, L2): "Shortest Cycle Through the Start Node" · topics: graphs, breadth-first-search · patterns: shortest-cycle, bfs-branch-labels, undirected-cycle
- all-ferries-run-except-cancelled (S6, L2): "BFS Distances in the Complement of a Directed Graph" · topics: graphs, bfs · patterns: complement-graph, bfs-levels, unvisited-list
- one-way-boat-lines-fewest-boardings (S6, L2): "Fewest Boardings on One-Way Boat Lines" · topics: graphs, bfs · patterns: bfs-shortest-path, implicit-graph, visited-pruning
- cheapest-pass-within-ride-limit (S6, L2): "Smallest Maximum Edge Level Within K Rides" · topics: graphs, bfs, binary-search · patterns: binary-search-on-answer, bfs-shortest-path
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Kahn ka tareeka (indegree queue) likhna
- DFS se topo order nikaalna
- Dependency (course order) sawaal me cycle par −1
- Sabse chhota (lexicographic) topo order heap se
lesson: about 2,350 words of English and as many of Hinglish; 12 sections; 4 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori hai
 2. concept: DAG
 3. concept: Kahn ka tareeka
 4. concept: DFS topo
 5. concept: Lexicographic order
 6. concept: Euler path ki jhalak: har edge ek baar (Hierholzer)
 7. example: Hal kiye udaharan (C++ aur Java)
 8. concept: Dry run: kadam-kadam (visual)
 9. note: C++ aur Java: kya alag hai
10. misconception: Aam galtiyan aur galat-fehmiyan
11. interview: Interview aur contest me kaise aata hai
12. summary: Saar aur revision card
C++ notes (Hinglish): priority_queue<int, vector<int>, greater<>> lexicographic ke liye.
Java notes (Hinglish): PriorityQueue<Integer> (default min).
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S6/topological-sort/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

### S6 module 4: Shortest paths, DSU and MST (`s6-shortest-paths-dsu`)

#### `bfs-shortest-paths-and-states`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S6 · bfs-shortest-paths-and-states
stage: S6, DSA 3: trees, BST, trie aur graphs
stage target: CF 1300-1700 · interview medium-hard (onsite)
module: s6-shortest-paths-dsu (module 4 of 5 in S6); curriculum title: Shortest paths, DSU aur MST
placement.module (English, use exactly): Shortest paths, DSU and MST
chapter: bfs-shortest-paths-and-states (chapter 1 of 6 in this module)
chapter title in the curriculum (Hinglish; write your own English title): BFS se shortest path: multi-source, 0-1 BFS, state graph
position base: 0 (the lesson at position 0; its problems at 1-15, easiest first)
problems: 15 = L1 3 (easy) · L2 9 (medium) · L3 3 (hard)
problem positions by level: L1 at 1-3 · L2 at 4-12 · L3 at 13-15
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1100-1800 (spread evenly; the lower levels in the lower half)
asked in interviews: medium · ICPC: yes
prerequisites (chapter slugs): grid-graphs, monotonic-deque
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- two-tokens-one-mirrored-command (S6, L3): "Fewest Commands to Join Two Mirrored Tokens" · topics: graphs, grid, queue · patterns: state-space-bfs, pair-state
- far-from-traps-then-shortest (S6, L3): "Safest Grid Route, Then the Shortest" · topics: graphs, grid, binary-search · patterns: multi-source-bfs, binary-search-on-answer
- king-walks-past-rooks-and-bishops (S6, L2): "King's Shortest Path Past Rooks and Bishops" · topics: graphs, grid, queue · patterns: grid-bfs, line-sweep
- flattest-fest-stage-plot (S5, L3): "Smallest Max Minus Min in a Fixed Rectangle" · topics: deque, arrays, matrix · patterns: monotonic-deque, sliding-window-maximum, sliding-window-minimum
- mela-stall-hops (S5, L3): "Best Path of Picks with Gap at Most K" · topics: deque, arrays, dynamic-programming · patterns: monotonic-deque, deque-dp-optimization, sliding-window-maximum
- shortest-profit-streak (S5, L3): "Shortest Subarray with Sum at Least K" · topics: deque, arrays, prefix-sums · patterns: monotonic-deque, prefix-sums, window-with-condition, two-pointers
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Unweighted graph me shortest distance aur path BFS se nikal sakta hai
- Multi-source BFS (kai shuruaat) laga sakta hai
- 0-1 BFS deque se kar sakta hai
- State (cell, keys, direction) ko node bana kar BFS kar sakta hai
lesson: about 2,450 words of English and as many of Hinglish; 13 sections; 4 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: 'kam se kam kadam'
 2. concept: BFS distance aur parent se path
 3. concept: Multi-source BFS
 4. concept: 0-1 BFS
 5. concept: State-space BFS: (node, extra info)
 6. concept: Grid BFS ke tricks: walls, portals, knight moves
 7. concept: Bidirectional BFS: dono taraf se
 8. example: Hal kiye udaharan (C++ aur Java)
 9. concept: Dry run: kadam-kadam (visual)
10. note: C++ aur Java: kya alag hai
11. misconception: Galat-fehmi: 'weighted graph par BFS bhi chalega'
12. interview: Interview aur contest me kaise aata hai
13. summary: Saar aur revision card
C++ notes (Hinglish): State ko ek int me encode karo (node * K + k); deque<int> 0-1 BFS ke liye.
Java notes (Hinglish): Queue ke liye int[] + head/tail (ArrayDeque<int[]> se kaafi tez); state encoding ek int/long me.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S6/bfs-shortest-paths-and-states/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `dijkstra`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S6 · dijkstra
stage: S6, DSA 3: trees, BST, trie aur graphs
stage target: CF 1300-1700 · interview medium-hard (onsite)
module: s6-shortest-paths-dsu (module 4 of 5 in S6); curriculum title: Shortest paths, DSU aur MST
placement.module (English, use exactly): Shortest paths, DSU and MST
chapter: dijkstra (chapter 2 of 6 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Dijkstra: weighted shortest path
position base: 100 (the lesson at position 100; its problems at 101-112, easiest first)
problems: 12 = L1 2 (easy) · L2 7 (medium) · L3 3 (hard)
problem positions by level: L1 at 101-102 · L2 at 103-109 · L3 at 110-112
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1100-1900 (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: yes
prerequisites (chapter slugs): bfs-shortest-paths-and-states, priority-queue-patterns, heap-internals
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- roll-the-treasure-box-lid-up (S6, L3): "Fewest Cube Rolls Keeping the Lid Off the Floor" · topics: graphs, bfs, simulation · patterns: state-graph-bfs, orientation-state
- ferry-companies-two-friends-meet (S6, L3): "Meeting Island for Two Friends by Ferry Company" · topics: graphs, bfs · patterns: virtual-nodes, two-source-bfs
- treasure-walk-far-from-the-guards (S6, L3): "Safest Grid Walk Within a Step Limit" · topics: graphs, bfs, binary-search · patterns: multi-source-bfs, binary-search-on-answer
- repair-desk-urgent-first (S5, L3): "Preemptive Priority Scheduling on One Desk" · topics: heap, simulation, sorting · patterns: event-simulation, greedy-with-heap
- bank-flow-window-median (S5, L3): "Median of Every Window of K Days" · topics: heap, arrays, sliding-window · patterns: two-heaps, running-median, lazy-deletion
- haveli-roof-rainwater (S5, L3): "Trap Rain Water on a 2D Height Grid" · topics: heap, matrix, graphs · patterns: greedy-with-heap
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Priority queue ke saath Dijkstra likhna
- Purani (stale) entries skip karna
- Raasta wapas banana (parent)
- Negative edge par kyun galat, batana
lesson: about 2,300 words of English and as many of Hinglish; 11 sections; 4 worked examples (each a whole program in C++ and in Java); 7 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori hai
 2. concept: Dijkstra ka idea
 3. concept: Heap ke saath
 4. concept: Stale entries
 5. concept: Path banana
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Aam galtiyan aur galat-fehmiyan
10. interview: Interview aur contest me kaise aata hai
11. summary: Saar aur revision card
C++ notes (Hinglish): priority_queue<pair<ll,int>, vector<pair<ll,int>>, greater<>>; dist long long.
Java notes (Hinglish): PriorityQueue<long[]> with Comparator.comparingLong(a -> a[0]); dist long[].
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S6/dijkstra/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `bellman-ford-floyd-warshall`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S6 · bellman-ford-floyd-warshall
stage: S6, DSA 3: trees, BST, trie aur graphs
stage target: CF 1300-1700 · interview medium-hard (onsite)
module: s6-shortest-paths-dsu (module 4 of 5 in S6); curriculum title: Shortest paths, DSU aur MST
placement.module (English, use exactly): Shortest paths, DSU and MST
chapter: bellman-ford-floyd-warshall (chapter 3 of 6 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Bellman-Ford aur Floyd-Warshall: negative edges aur saari jodiyan
position base: 200 (the lesson at position 200; its problems at 201-212, easiest first)
problems: 12 = L1 3 (easy) · L2 5 (medium) · L3 4 (hard)
problem positions by level: L1 at 201-203 · L2 at 204-208 · L3 at 209-212
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1100-1900 (spread evenly; the lower levels in the lower half)
asked in interviews: medium · ICPC: yes
prerequisites (chapter slugs): dijkstra
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- keep-shortest-roads-cheapest-upkeep (S6, L3): "Cheapest Roads That Keep All Shortest Distances" · topics: graphs, shortest-path, greedy · patterns: dijkstra, shortest-path-dag
- smallest-toll-cap-within-deadline (S6, L3): "Smallest Toll Limit That Meets a Deadline" · topics: graphs, shortest-path, binary-search · patterns: binary-search-on-answer, dijkstra
- full-tank-only-truck-fuel (S6, L3): "Cheapest Trip When Pumps Only Fill the Tank Full" · topics: graphs, shortest-path, heap · patterns: dijkstra, state-graph, fuel-state
- roll-the-treasure-box-lid-up (S6, L3): "Fewest Cube Rolls Keeping the Lid Off the Floor" · topics: graphs, bfs, simulation · patterns: state-graph-bfs, orientation-state
- ferry-companies-two-friends-meet (S6, L3): "Meeting Island for Two Friends by Ferry Company" · topics: graphs, bfs · patterns: virtual-nodes, two-source-bfs
- treasure-walk-far-from-the-guards (S6, L3): "Safest Grid Walk Within a Step Limit" · topics: graphs, bfs, binary-search · patterns: multi-source-bfs, binary-search-on-answer
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Negative edges ke saath shortest path nikaalna
- Negative cycle pakadna
- All-pairs shortest path (n ≤ 400) nikaalna
- Kaunsa algorithm kab: table banana
lesson: about 2,250 words of English and as many of Hinglish; 12 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori hai
 2. concept: Bellman-Ford
 3. concept: Negative cycle
 4. concept: Floyd-Warshall
 5. concept: Algorithm chunne ki table
 6. concept: Difference constraints: inequalities ko graph banao
 7. example: Hal kiye udaharan (C++ aur Java)
 8. concept: Dry run: kadam-kadam (visual)
 9. note: C++ aur Java: kya alag hai
10. misconception: Aam galtiyan aur galat-fehmiyan
11. interview: Interview aur contest me kaise aata hai
12. summary: Saar aur revision card
C++ notes (Hinglish): INF ko 1e18 rakho aur INF + w overflow se bacho.
Java notes (Hinglish): Long.MAX_VALUE / 4 jaisa INF; overflow se bacho.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S6/bellman-ford-floyd-warshall/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `disjoint-set-union`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S6 · disjoint-set-union
stage: S6, DSA 3: trees, BST, trie aur graphs
stage target: CF 1300-1700 · interview medium-hard (onsite)
module: s6-shortest-paths-dsu (module 4 of 5 in S6); curriculum title: Shortest paths, DSU aur MST
placement.module (English, use exactly): Shortest paths, DSU and MST
chapter: disjoint-set-union (chapter 4 of 6 in this module)
chapter title in the curriculum (Hinglish; write your own English title): DSU (union-find): groups jodna aur poochna
position base: 300 (the lesson at position 300; its problems at 301-313, easiest first)
problems: 13 = L1 2 (easy) · L2 8 (medium) · L3 3 (hard)
problem positions by level: L1 at 301-302 · L2 at 303-310 · L3 at 311-313
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1300-1800 (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: yes
prerequisites (chapter slugs): graph-representation, amortized-and-recurrence-analysis
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- two-corridor-runs-before-the-bell (S6, L1): "Count Two-Edge Paths Within a Time Limit" · topics: graphs, sorting, two-pointers · patterns: adjacency-list, sort-each-list, two-pointers
- shutters-that-leave-one-way-out (S6, L1): "Count Degree-One Nodes After Each Edge Flip" · topics: graphs, matrices, simulation · patterns: adjacency-matrix, degree-count, incremental-update
- rooms-busier-than-their-neighbours (S6, L1): "Nodes with Degree Above Their Neighbours' Average" · topics: graphs, arrays · patterns: degree-count, adjacency-list, integer-comparison
- piggy-bank-fair-fee (S5, L2): "Smallest Fixed Fee That Pays for Array Growth" · topics: complexity, arrays, math · patterns: potential-method, amortized-analysis, dynamic-array, operation-counting
- dabba-queue-bulk-moves (S5, L2): "Queue from Two Stacks with Bulk Commands" · topics: complexity, queue, stack · patterns: two-stack-queue, amortized-analysis, operation-counting, potential-method
- thali-rack-bulk-resize (S5, L2): "Count Moves of a Doubling and Halving Array" · topics: complexity, arrays · patterns: dynamic-array, amortized-analysis, potential-method, operation-counting
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Path compression + union by size likhna
- Online connectivity queries ka jawab dena
- Components ka size aur ginti rakhna
- DSU se cycle pakadna
lesson: about 2,500 words of English and as many of Hinglish; 14 sections; 4 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori hai
 2. concept: DSU ka idea
 3. concept: Path compression
 4. concept: Union by size
 5. concept: Upyog
 6. concept: DSU se agla khaali index (interval painting)
 7. concept: Har component ka min/max/sum
 8. concept: Amortized: union by size + path compression kyun tez (aggregate)
 9. example: Hal kiye udaharan (C++ aur Java)
10. concept: Dry run: kadam-kadam (visual)
11. note: C++ aur Java: kya alag hai
12. misconception: Aam galtiyan aur galat-fehmiyan
13. interview: Interview aur contest me kaise aata hai
14. summary: Saar aur revision card
C++ notes (Hinglish): Recursive find gehra ho sakta hai; path compression ke saath theek.
Java notes (Hinglish): Iterative find behtar (stack depth).
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S6/disjoint-set-union/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `minimum-spanning-tree`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S6 · minimum-spanning-tree
stage: S6, DSA 3: trees, BST, trie aur graphs
stage target: CF 1300-1700 · interview medium-hard (onsite)
module: s6-shortest-paths-dsu (module 4 of 5 in S6); curriculum title: Shortest paths, DSU aur MST
placement.module (English, use exactly): Shortest paths, DSU and MST
chapter: minimum-spanning-tree (chapter 5 of 6 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Minimum spanning tree: Kruskal aur Prim
position base: 400 (the lesson at position 400; its problems at 401-411, easiest first)
problems: 11 = L1 3 (easy) · L2 6 (medium) · L3 2 (hard)
problem positions by level: L1 at 401-403 · L2 at 404-409 · L3 at 410-411
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1100-1900 (spread evenly; the lower levels in the lower half)
asked in interviews: medium · ICPC: yes
prerequisites (chapter slugs): disjoint-set-union, priority-queue-patterns
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- when-towers-lose-control-room (S6, L3): "When Each Node Loses Its Path to the Root" · topics: dsu, graphs · patterns: disjoint-set-union, offline-reverse, member-lists, deletion-to-insertion
- fest-teams-from-rumours (S6, L3): "Same or Different Teams from Online Rumours" · topics: dsu, math · patterns: disjoint-set-union, parity-dsu, bipartite-online, counting
- students-switching-project-groups (S6, L3): "Merge Groups and Move Single Members Out" · topics: dsu, data-structures · patterns: disjoint-set-union, fresh-node-deletion, component-sizes, component-count
- repair-desk-urgent-first (S5, L3): "Preemptive Priority Scheduling on One Desk" · topics: heap, simulation, sorting · patterns: event-simulation, greedy-with-heap
- bank-flow-window-median (S5, L3): "Median of Every Window of K Days" · topics: heap, arrays, sliding-window · patterns: two-heaps, running-median, lazy-deletion
- haveli-roof-rainwater (S5, L3): "Trap Rain Water on a 2D Height Grid" · topics: heap, matrix, graphs · patterns: greedy-with-heap
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Kruskal (sort + DSU) likhna
- Prim (heap) likhna
- MST ke gun (cut property) samajhna
- MST se jude sawaal (raaste ka max edge) ka idea
lesson: about 2,100 words of English and as many of Hinglish; 11 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori hai
 2. concept: MST kya hai
 3. concept: Kruskal
 4. concept: Prim
 5. concept: Cut property
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Aam galtiyan aur galat-fehmiyan
10. interview: Interview aur contest me kaise aata hai
11. summary: Saar aur revision card
C++ notes (Hinglish): Edges vector<array<int,3>> sort.
Java notes (Hinglish): int[][] edges sort by weight; jod long.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S6/minimum-spanning-tree/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `dohraao-graphs`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S6 · dohraao-graphs
stage: S6, DSA 3: trees, BST, trie aur graphs
stage target: CF 1300-1700 · interview medium-hard (onsite)
module: s6-shortest-paths-dsu (module 4 of 5 in S6); curriculum title: Shortest paths, DSU aur MST
placement.module (English, use exactly): Shortest paths, DSU and MST
chapter: dohraao-graphs (chapter 6 of 6 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Dohraao: graphs, shortest paths, DSU aur MST (timed mini-checkpoint)
position base: 500 (the lesson at position 500; its problems at 501-512, easiest first)
problems: 12 = L1 2 (easy) · L2 10 (medium)
problem positions by level: L1 at 501-502 · L2 at 503-512
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1300-1700 (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: yes
prerequisites (chapter slugs): minimum-spanning-tree, bellman-ford-floyd-warshall, topological-sort, grid-graphs, trees-as-graphs-cp
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- worst-road-count-on-tanker-route (S6, L3): "Costliest Road on a Tree Path and Its Count" · topics: graphs, trees, union-find · patterns: kruskal, binary-lifting, path-maximum
- smallest-cost-spread-road-plan (S6, L3): "Connect Villages with the Smallest Cost Spread" · topics: graphs, greedy, union-find · patterns: kruskal, sliding-window, dsu
- cheapest-plan-after-every-survey (S6, L2): "Cheapest Village Network After Each New Road" · topics: graphs, greedy, union-find · patterns: incremental-mst, kruskal, dsu
- shortest-paying-power-ring (S6, L3): "Fewest Edges in a Negative Weight Cycle" · topics: graphs, shortest-paths, matrix, dynamic-programming · patterns: min-plus-matrix, binary-lifting, negative-cycle-detection
- lines-fail-one-by-one (S6, L3): "Cut-Off Pairs and Total Loss as Lines Fail" · topics: graphs, shortest-paths, matrix · patterns: floyd-warshall, reverse-offline, add-one-edge
- smallest-fee-stops-money-loops (S6, L3): "Smallest Fee That Removes All Negative Cycles" · topics: graphs, shortest-paths, binary-search · patterns: binary-search-on-answer, negative-cycle-detection, bellman-ford
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Bina tag ke BFS, 0-1 BFS, Dijkstra, Bellman-Ford, DSU, MST aur topo sort me se chunna
- Graph ko statement se khud banana (nodes kya, edges kya)
- 30 minute ke timed mini-checkpoint me 5/8
lesson: about 1,300 words of English and as many of Hinglish; 10 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori hai: dohraao se yaad pakki
 2. concept: Is hisse me kya seekha (chhota saar)
 3. concept: Pattern pehchaano: kaunsa auzaar kab
 4. example: Mixed worked examples
 5. note: C++ aur Java: jaal ki list
 6. misconception: 10 sabse aam galtiyan
 7. concept: Timed mini-checkpoint: 30 minute ka niyam
 8. interview: Sawaal-jawab (samajh pakki karo)
 9. concept: Practice set ka tareeka (time ke saath)
10. summary: Saar aur revision card
C++ notes (Hinglish): Jaal: dist me int overflow, PQ me purani entry skip karna bhoolna, recursion depth DFS me.
Java notes (Hinglish): Jaal: List<Integer>[] adj ka boxing, PQ comparator overflow, recursive DFS par StackOverflowError.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S6/dohraao-graphs/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

### S6 module 5: The S6 ladder (`s6-review`)

#### `ladder-1400-1600`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S6 · ladder-1400-1600
stage: S6, DSA 3: trees, BST, trie aur graphs
stage target: CF 1300-1700 · interview medium-hard (onsite)
module: s6-review (module 5 of 5 in S6); curriculum title: S6 ka ladder
placement.module (English, use exactly): The S6 ladder
chapter: ladder-1400-1600 (chapter 1 of 1 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Ladder 1400-1600: trees aur graphs mixed + S6 ka dohraao
position base: 0 (the lesson at position 0; its problems at 1-32, easiest first)
problems: 32 = L2 29 (medium) · L3 3 (hard)
problem positions by level: L2 at 1-29 · L3 at 30-32
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1400-1600
rating buckets (rating: problems): 1400: 10 · 1500: 10 · 1600: 9 · 1800: 3 (stretch)
asked in interviews: high · ICPC: yes
prerequisites (chapter slugs): ladder-1200-1400, dohraao-trees, dohraao-graphs
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- shamiana-roof-outline (S5, L2): "Outline of Overlapping Flat Roofs" · topics: heap, priority-queue, intervals, sorting · patterns: sweep-line, max-heap, lazy-deletion, event-points, skyline
- run-rate-longest-stretch (S5, L2): "Longest Run of Days with Average at Least T" · topics: stack, prefix-sums, arrays · patterns: monotonic-stack, prefix-sums, subtract-the-target, widest-ramp, two-pass
- kabaddi-alliance-merge-cost (S5, L2): "Cheapest Way to Merge a Row of Teams" · topics: stack, greedy, arrays · patterns: monotonic-stack, exchange-argument, remove-local-minimum, merge-cost-tree, amortized-analysis
- open-k-taps-wet-most-pipe (S6, L2): "Most Pipe Filled by K Taps" · topics: trees, greedy, sorting · patterns: longest-chain-decomposition, greedy
- office-salary-gap-to-nearest-senior (S6, L2): "Salary Gap to the Closest Boss" · topics: trees, ordered-sets · patterns: dfs-with-ordered-set, predecessor-successor
- water-meter-register-meeting-entry (S6, L2): "Last Entry Two Meter Searches Share" · topics: trees, binary-search-tree · patterns: bst-lca, range-minimum, sparse-table
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Bina topic tag ke 1400-1600 band ke sawaalon me sahi technique pehchaane
- Contest jaisi time-limit me sawaalon ka kram aur samay tay kare
- Har galat ya adhoore sawaal ko 24 ghante me upsolve karke galti-diary me likhe
- Is stage ke 10 sabse aam jaal pehchaan kar unse bache
lesson: about 1,300 words of English and as many of Hinglish; 10 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: no
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Is set ka lakshya
 2. concept: Topic chhupa kyun: contest aur interview jaisa abhyaas
 3. concept: Kram aur time plan (kab hint, kab editorial)
 4. concept: Pattern pehchaano: clue se auzaar (nakshaa)
 5. example: Mixed worked examples
 6. misconception: 10 sabse aam galtiyan (is stage ki)
 7. concept: Upsolve aur galti-diary
 8. note: C++ aur Java: jaal ki list
 9. interview: Sawaal-jawab: contest aur interview me
10. summary: Saar aur revision card
C++ notes (Hinglish): Is stage ke C++ jaal: priority_queue me greater<>, INF + w overflow, recursion me bada vector copy.
Java notes (Hinglish): Is stage ke Java jaal: line graph par recursive DFS StackOverflow, ArrayList[] generic warning, PriorityQueue<long[]> comparator.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S6/ladder-1400-1600/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

## S7: Dynamic programming: recursion se table tak

Target: CF 1400-1800 · interview medium-hard.

### S7 module 1: DP foundations (`s7-dp-foundations`)

#### `dp-introduction`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S7 · dp-introduction
stage: S7, Dynamic programming: recursion se table tak
stage target: CF 1400-1800 · interview medium-hard
module: s7-dp-foundations (module 1 of 4 in S7); curriculum title: DP ki neev
placement.module (English, use exactly): DP foundations
chapter: dp-introduction (chapter 1 of 4 in this module)
chapter title in the curriculum (Hinglish; write your own English title): DP ka parichay: yaad rakho, dobara mat karo
position base: 0 (the lesson at position 0; its problems at 1-12, easiest first)
problems: 12 = L1 8 (easy) · L2 4 (medium)
problem positions by level: L1 at 1-8 · L2 at 9-12
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1000-1400 (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: yes
prerequisites (chapter slugs): recursion-tree-and-leap-of-faith, hashing-patterns
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- kth-call-in-tree (S5, L2): "Argument of the K-th Call in a Recursion" · topics: recursion · patterns: recursion-tree, leap-of-faith, call-count
- boss-chain-depths (S5, L2): "Depth of Every Employee Below Top Bosses" · topics: recursion, arrays · patterns: leap-of-faith, deep-recursion, memoization
- bead-necklace-count (S5, L2): "Count Red Beads in a Recursive String" · topics: recursion, divide-and-conquer · patterns: leap-of-faith, recursion-tree, halving, call-count
- cipher-shift-families (S4, L2): "Group Words That are Letter Shifts of Each Other" · topics: hashing, hash-maps, strings · patterns: signature-key, grouping
- xor-partner-pairs (S4, L2): "Count Pairs with a Given XOR" · topics: hashing, hash-maps, bit-manipulation · patterns: complement-lookup, count-pairs
- best-pair-same-digit-sum (S4, L2): "Largest Pair Sum with Equal Digit Sums" · topics: hashing, math · patterns: group-by-key, best-so-far-per-key
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Overlapping subproblems aur optimal substructure pehchaanna
- Recursion → memoization → tabulation → space optimize ki seedhi chadhna
- State aur transition shabdon me likhna
- Seedhiyan chadhne jaisa ginti sawaal hal karna
lesson: about 2,500 words of English and as many of Hinglish; 12 sections; 6 worked examples (each a whole program in C++ and in Java); 10 quiz questions (5 of them revise the previous stage); dry-run slides: yes, at least 1
previous stage, for the 5 revision questions: S6, DSA 3: trees, BST, trie aur graphs; its modules: Binary trees · BST, ordered sets and trie · Graph basics · Shortest paths, DSU and MST · The S6 ladder; its chapters: tree-basics-traversals, heap-internals, level-order-and-views, tree-recursion-patterns, tree-paths-and-lca, tree-construction-serialization, bst-basics, ordered-sets-as-balanced-bst, trie-basics, dohraao-trees, graph-representation, bfs-and-dfs, grid-graphs, trees-as-graphs-cp, cycles-and-bipartite, topological-sort, bfs-shortest-paths-and-states, dijkstra, bellman-ford-floyd-warshall, disjoint-set-union, minimum-spanning-tree, dohraao-graphs, ladder-1400-1600
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori hai
 2. concept: Dobara hisaab ka nuksaan
 3. concept: Memoization
 4. concept: Tabulation
 5. concept: Space optimize
 6. concept: State aur transition likhna
 7. example: Hal kiye udaharan (C++ aur Java)
 8. concept: Dry run: kadam-kadam (visual)
 9. note: C++ aur Java: kya alag hai
10. misconception: Aam galtiyan aur galat-fehmiyan
11. interview: Interview aur contest me kaise aata hai
12. summary: Saar aur revision card
C++ notes (Hinglish): memo vector<long long>(n + 1, −1); recursion se memo me pehle jaancho.
Java notes (Hinglish): long[] memo, Arrays.fill(memo, −1); gehri recursion ke liye table behtar.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S7/dp-introduction/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `dp-from-recursion-drills`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S7 · dp-from-recursion-drills
stage: S7, Dynamic programming: recursion se table tak
stage target: CF 1400-1800 · interview medium-hard
module: s7-dp-foundations (module 1 of 4 in S7); curriculum title: DP ki neev
placement.module (English, use exactly): DP foundations
chapter: dp-from-recursion-drills (chapter 2 of 4 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Recursion se table: DP ki drills
position base: 100 (the lesson at position 100; its problems at 101-120, easiest first)
problems: 20 = L1 14 (easy) · L2 6 (medium)
problem positions by level: L1 at 101-114 · L2 at 115-120
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1000-1300 (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: yes
prerequisites (chapter slugs): dp-introduction
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- grain-sack-rival-weights (S7, L2): "Maximum Earnings When Nearby Weights Clash" · topics: dynamic-programming, arrays, hashing · patterns: take-or-skip, group-by-value
- garland-string-length-ways (S7, L2): "Count Ordered Sums Using a Size Range" · topics: dynamic-programming, prefix-sums · patterns: count-ways, window-sum
- mela-booth-no-repeat-joy (S7, L2): "Best Total with No Same Activity Two Days Running" · topics: dynamic-programming, arrays · patterns: state-dp, space-optimization
- kth-call-in-tree (S5, L2): "Argument of the K-th Call in a Recursion" · topics: recursion · patterns: recursion-tree, leap-of-faith, call-count
- boss-chain-depths (S5, L2): "Depth of Every Employee Below Top Bosses" · topics: recursion, arrays · patterns: leap-of-faith, deep-recursion, memoization
- bead-necklace-count (S5, L2): "Count Red Beads in a Recursive String" · topics: recursion, divide-and-conquer · patterns: leap-of-faith, recursion-tree, halving, call-count
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Kisi bhi recursion ko memo me badalna (3 line ka badlaav)
- Memo ko table me badalna: loop ka kram base case se
- Table ko 1–2 variables tak sikodna
- Har drill me state, transition aur base case likh kar dena
lesson: about 1,900 words of English and as many of Hinglish; 11 sections; 4 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori hai
 2. concept: Seedhi: recursion → memo → table → space
 3. concept: Memo lagane ke 3 kadam
 4. concept: Table ka loop kram
 5. concept: Space sikodna
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Aam galtiyan aur galat-fehmiyan
10. interview: Interview aur contest me kaise aata hai
11. summary: Saar aur revision card
C++ notes (Hinglish): memo ko vector se, map se nahi (map O(log n) aur bhaari).
Java notes (Hinglish): memo long[] ya int[][]; HashMap memo dheema aur boxing.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S7/dp-from-recursion-drills/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `dp-1d`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S7 · dp-1d
stage: S7, Dynamic programming: recursion se table tak
stage target: CF 1400-1800 · interview medium-hard
module: s7-dp-foundations (module 1 of 4 in S7); curriculum title: DP ki neev
placement.module (English, use exactly): DP foundations
chapter: dp-1d (chapter 3 of 4 in this module)
chapter title in the curriculum (Hinglish; write your own English title): 1D DP: pick / not pick, decodings, partitions, jumps
position base: 200 (the lesson at position 200; its problems at 201-219, easiest first)
problems: 19 = L1 8 (easy) · L2 10 (medium) · L3 1 (hard)
problem positions by level: L1 at 201-208 · L2 at 209-218 · L3 at 219
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1200-1600 (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: yes
prerequisites (chapter slugs): dp-from-recursion-drills
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- pipe-joining-longer-cost (S7, L2): "Merge Neighbouring Pipes with the Longer One's Cost" · topics: dynamic-programming, recursion · patterns: interval-dp, merge-cost
- garba-steps-chain-bonus (S7, L2): "Common Subsequence Score with a Streak Bonus" · topics: dynamic-programming, strings · patterns: longest-common-subsequence, ends-with-state
- spice-shelf-swap-fix (S7, L2): "Edit Distance with Adjacent Swaps and Own Costs" · topics: dynamic-programming, strings · patterns: edit-distance, adjacent-swap
- grain-sack-rival-weights (S7, L2): "Maximum Earnings When Nearby Weights Clash" · topics: dynamic-programming, arrays, hashing · patterns: take-or-skip, group-by-value
- garland-string-length-ways (S7, L2): "Count Ordered Sums Using a Size Range" · topics: dynamic-programming, prefix-sums · patterns: count-ways, window-sum
- mela-booth-no-repeat-joy (S7, L2): "Best Total with No Same Activity Two Days Running" · topics: dynamic-programming, arrays · patterns: state-dp, space-optimization
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Padosi na chuno (max jod) DP likhna
- Jumps ka min cost nikaalna
- Decode ways jaisa ginti sawaal hal karna
- Circular version (do baar chalao) sambhalna
lesson: about 2,300 words of English and as many of Hinglish; 11 sections; 5 worked examples (each a whole program in C++ and in Java); 7 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori hai
 2. concept: Padosi nahi
 3. concept: Jumps
 4. concept: Decode ways jaisa
 5. concept: Circular
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Aam galtiyan aur galat-fehmiyan
10. interview: Interview aur contest me kaise aata hai
11. summary: Saar aur revision card
C++ notes (Hinglish): dp ko long long; dp array global ya vector me rakho, bada local array stack tod deta hai.
Java notes (Hinglish): dp ko long; Java recursive memo n > ~10^4 par StackOverflowError: bottom-up likho ya bada-stack Thread.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S7/dp-1d/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `dp-grids`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S7 · dp-grids
stage: S7, Dynamic programming: recursion se table tak
stage target: CF 1400-1800 · interview medium-hard
module: s7-dp-foundations (module 1 of 4 in S7); curriculum title: DP ki neev
placement.module (English, use exactly): DP foundations
chapter: dp-grids (chapter 4 of 4 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Grid DP: raaste, min path sum, rukaavatein
position base: 300 (the lesson at position 300; its problems at 301-317, easiest first)
problems: 17 = L1 7 (easy) · L2 8 (medium) · L3 2 (hard)
problem positions by level: L1 at 301-307 · L2 at 308-315 · L3 at 316-317
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1200-1700 (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: yes
prerequisites (chapter slugs): dp-1d, two-d-arrays
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- vegetable-truck-one-long-drive (S7, L3): "Cheapest Route with One Extra Long Jump Allowed" · topics: dynamic-programming, arrays · patterns: linear-dp, sliding-window-minimum, monotonic-queue, two-states
- harvester-rentals-with-idle-days (S7, L2): "Most Profit from Fixed Length Jobs with Gaps" · topics: dynamic-programming, arrays · patterns: linear-dp, take-or-skip, prefix-sums
- flooded-field-stone-hops (S7, L2): "Count Ways to Cross with Bounded Jumps" · topics: dynamic-programming, strings · patterns: linear-dp, count-ways, sliding-window-sum
- island-cells (S2, L1): "Count Lone Land Cells and Border Land Cells" · topics: arrays, 2d-arrays · patterns: grid-traversal, neighbour-check, bounds-check
- rotate-grid-90 (S2, L1): "Rotate a Grid 90 Degrees Clockwise" · topics: arrays, 2d-arrays · patterns: grid-traversal, index-mapping, rotation
- row-with-most-ones (S2, L1): "Find the Row with the Most Ones" · topics: arrays, 2d-arrays · patterns: row-traversal, staircase-walk, max-of-values
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Raaston ki ginti aur rukaavat ke saath DP
- Min path sum aur triangle DP
- Do log ek saath grid me (3D state)
- Space ko ek row tak ghataana
lesson: about 2,200 words of English and as many of Hinglish; 11 sections; 4 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori hai
 2. concept: Raaston ki ginti
 3. concept: Min path
 4. concept: Do walker
 5. concept: Row se space bachao
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Aam galtiyan aur galat-fehmiyan
10. interview: Interview aur contest me kaise aata hai
11. summary: Saar aur revision card
C++ notes (Hinglish): dp global ya vector me (local array nahi); 3D vector bhaari, static array ya flattening; memset sirf 0 aur -1 ke liye safe.
Java notes (Hinglish): int[][][] memory hisaab (har row ek object); 2D array fill karne ke liye har row par Arrays.fill; recursive memo n > ~10^4 par StackOverflowError, bottom-up behtar.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S7/dp-grids/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

### S7 module 2: Classic DP families (`s7-dp-classic`)

#### `dp-subset-sum`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S7 · dp-subset-sum
stage: S7, Dynamic programming: recursion se table tak
stage target: CF 1400-1800 · interview medium-hard
module: s7-dp-classic (module 2 of 4 in S7); curriculum title: Classic DP parivaar
placement.module (English, use exactly): Classic DP families
chapter: dp-subset-sum (chapter 1 of 7 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Subset sum aur partition
position base: 0 (the lesson at position 0; its problems at 1-15, easiest first)
problems: 15 = L1 6 (easy) · L2 8 (medium) · L3 1 (hard)
problem positions by level: L1 at 1-6 · L2 at 7-14 · L3 at 15
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1300-1700 (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: yes
prerequisites (chapter slugs): dp-1d, subsets-and-subsequences
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- vegetable-truck-one-long-drive (S7, L3): "Cheapest Route with One Extra Long Jump Allowed" · topics: dynamic-programming, arrays · patterns: linear-dp, sliding-window-minimum, monotonic-queue, two-states
- harvester-rentals-with-idle-days (S7, L2): "Most Profit from Fixed Length Jobs with Gaps" · topics: dynamic-programming, arrays · patterns: linear-dp, take-or-skip, prefix-sums
- flooded-field-stone-hops (S7, L2): "Count Ways to Cross with Bounded Jumps" · topics: dynamic-programming, strings · patterns: linear-dp, count-ways, sliding-window-sum
- no-adjacent-stalls (S5, L2): "Count Non-Adjacent Subsets with Sum at Least S" · topics: recursion, backtracking · patterns: pick-or-skip, pruning
- kth-subset-in-dictionary-order (S5, L2): "K-th Subset in Dictionary Order" · topics: recursion, backtracking · patterns: pick-or-skip, leap-of-faith, skip-a-block
- closest-equal-teams (S5, L2): "Split into Two Equal-Size Teams Fairly" · topics: recursion, backtracking · patterns: pick-or-skip, pruning
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Subset sum boolean DP likhna
- Barabar partition aur min difference nikaalna
- Sum k wale subsets gin-na (zero ka dhyan)
- bitset se tez subset sum (C++) samajhna
lesson: about 2,200 words of English and as many of Hinglish; 11 sections; 4 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori hai
 2. concept: Subset sum
 3. concept: Partition
 4. concept: Ginti aur zero
 5. concept: Bitset trick
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Aam galtiyan aur galat-fehmiyan
10. interview: Interview aur contest me kaise aata hai
11. summary: Saar aur revision card
C++ notes (Hinglish): bitset<100001> b; b |= b << x.
Java notes (Hinglish): java.util.BitSet me shift nahi: boolean[] DP ya long[] se khud shift.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S7/dp-subset-sum/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `dp-knapsack`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S7 · dp-knapsack
stage: S7, Dynamic programming: recursion se table tak
stage target: CF 1400-1800 · interview medium-hard
module: s7-dp-classic (module 2 of 4 in S7); curriculum title: Classic DP parivaar
placement.module (English, use exactly): Classic DP families
chapter: dp-knapsack (chapter 2 of 7 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Knapsack: 0/1, unbounded aur coins ke roop
position base: 100 (the lesson at position 100; its problems at 101-117, easiest first)
problems: 17 = L1 5 (easy) · L2 10 (medium) · L3 2 (hard)
problem positions by level: L1 at 101-105 · L2 at 106-115 · L3 at 116-117
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1300-1800 (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: yes
prerequisites (chapter slugs): dp-subset-sum
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- three-mela-handcarts-fairest-loads (S7, L3): "Split Weights into Three Groups as Evenly as Possible" · topics: dynamic-programming, arrays · patterns: subset-sum, two-dimensional-reachability, partition, bitset
- farm-pump-skip-neighbour-fields (S7, L2): "Largest Sum at Most t Without Adjacent Elements" · topics: dynamic-programming, arrays · patterns: subset-sum, no-adjacent, bitset
- laddoo-boxes-fewest-packets-leftover (S7, L2): "Fewest Packets That Leave Remainder r" · topics: dynamic-programming, arrays, math · patterns: subset-sum, remainder-dp, fewest-items
- vegetable-truck-one-long-drive (S7, L3): "Cheapest Route with One Extra Long Jump Allowed" · topics: dynamic-programming, arrays · patterns: linear-dp, sliding-window-minimum, monotonic-queue, two-states
- harvester-rentals-with-idle-days (S7, L2): "Most Profit from Fixed Length Jobs with Gaps" · topics: dynamic-programming, arrays · patterns: linear-dp, take-or-skip, prefix-sums
- flooded-field-stone-hops (S7, L2): "Count Ways to Cross with Bounded Jumps" · topics: dynamic-programming, strings · patterns: linear-dp, count-ways, sliding-window-sum
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- 0/1 knapsack 2D aur 1D (ulta loop kyun) likhna
- Unbounded knapsack (seedha loop) likhna
- Coins: min coins aur ways nikaalna
- Rod cutting jaise sawaal hal karna
lesson: about 2,400 words of English and as many of Hinglish; 11 sections; 4 worked examples (each a whole program in C++ and in Java); 7 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori hai
 2. concept: 0/1 knapsack
 3. concept: 1D me ulta loop
 4. concept: Unbounded
 5. concept: Coins ke do sawaal
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Aam galtiyan aur galat-fehmiyan
10. interview: Interview aur contest me kaise aata hai
11. summary: Saar aur revision card
C++ notes (Hinglish): Ways ke liye mod; INF ke liye 1e9 (2 INF jode to bhi int me); dp global/vector me, local array nahi; memset sirf 0/-1.
Java notes (Hinglish): Ways ke liye mod; Integer.MAX_VALUE + 1 overflow se bacho; long[] ek row; recursive memo n·W bada ho to bottom-up (StackOverflowError).
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S7/dp-knapsack/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `dp-lcs-family`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S7 · dp-lcs-family
stage: S7, Dynamic programming: recursion se table tak
stage target: CF 1400-1800 · interview medium-hard
module: s7-dp-classic (module 2 of 4 in S7); curriculum title: Classic DP parivaar
placement.module (English, use exactly): Classic DP families
chapter: dp-lcs-family (chapter 3 of 7 in this module)
chapter title in the curriculum (Hinglish; write your own English title): LCS parivaar: do strings par DP
position base: 200 (the lesson at position 200; its problems at 201-216, easiest first)
problems: 16 = L1 4 (easy) · L2 10 (medium) · L3 2 (hard)
problem positions by level: L1 at 201-204 · L2 at 205-214 · L3 at 215-216
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1100-1800 (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: yes
prerequisites (chapter slugs): dp-grids, strings-basics
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- two-processions-separate-roads (S7, L3): "Two Non-Overlapping Grid Paths with Maximum Total" · topics: dynamic-programming, matrices · patterns: grid-dp, two-walkers-state, anti-diagonal-states
- pantry-aisles-short-walk (S7, L3): "Maximum Path Sum with Limited Vertical Moves" · topics: dynamic-programming, sliding-window · patterns: grid-dp, monotonic-deque, prefix-sums
- two-pickers-on-one-tape (S7, L2): "Two Grid Walkers Who Must Keep Their Distance" · topics: dynamic-programming, matrices · patterns: grid-dp, two-walkers-state
- repeated-substring-check (S2, L1): "Smallest Repeating Block of a Word" · topics: strings · patterns: try-every-divisor, modulo-index, helper-function
- version-compare (S2, L1): "Compare Two Version Numbers" · topics: strings · patterns: parse-numbers, two-pointers, part-by-part-compare
- nth-char-queries (S2, L0): "Print the I-th Character for Many Queries" · topics: strings · patterns: string-indexing, range-check, queries
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- LCS table banana aur LCS chhapna
- Longest common substring nikaalna
- Shortest common supersequence banana
- LCS se palindrome ke liye min insertions nikaalna
lesson: about 2,450 words of English and as many of Hinglish; 12 sections; 4 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori hai
 2. concept: LCS
 3. concept: LCS chhapna
 4. concept: Common substring
 5. concept: Supersequence aur palindrome
 6. concept: nxt[i][c] table: subsequence check tez
 7. example: Hal kiye udaharan (C++ aur Java)
 8. concept: Dry run: kadam-kadam (visual)
 9. note: C++ aur Java: kya alag hai
10. misconception: Aam galtiyan aur galat-fehmiyan
11. interview: Interview aur contest me kaise aata hai
12. summary: Saar aur revision card
C++ notes (Hinglish): dp[n+1][m+1] vector me; do rows se space; string index 0 se, dp 1 se (off-by-one).
Java notes (Hinglish): int[n+1][m+1] (m bada ho to do int[] rows); charAt loop me theek, par toCharArray tez.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S7/dp-lcs-family/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `dp-edit-distance-matching`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S7 · dp-edit-distance-matching
stage: S7, Dynamic programming: recursion se table tak
stage target: CF 1400-1800 · interview medium-hard
module: s7-dp-classic (module 2 of 4 in S7); curriculum title: Classic DP parivaar
placement.module (English, use exactly): Classic DP families
chapter: dp-edit-distance-matching (chapter 4 of 7 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Edit distance aur pattern matching (wildcard)
position base: 300 (the lesson at position 300; its problems at 301-312, easiest first)
problems: 12 = L1 2 (easy) · L2 6 (medium) · L3 4 (hard)
problem positions by level: L1 at 301-302 · L2 at 303-308 · L3 at 309-312
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1100-1900 (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: yes
prerequisites (chapter slugs): dp-lcs-family
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- travel-kth-longest-tour (S7, L3): "K-th Smallest Longest Common Subsequence" · topics: dynamic-programming, strings · patterns: two-string-dp, counting-distinct, kth-lexicographic
- border-beads-mirror-through-each (S7, L3): "Longest Palindromic Subsequence Through Each Position" · topics: dynamic-programming, strings · patterns: interval-dp, lcs-with-reverse, inside-outside
- festival-garland-count-shortest (S7, L2): "Count the Shortest Common Supersequences" · topics: dynamic-programming, strings · patterns: two-string-dp, counting, shortest-common-supersequence
- two-processions-separate-roads (S7, L3): "Two Non-Overlapping Grid Paths with Maximum Total" · topics: dynamic-programming, matrices · patterns: grid-dp, two-walkers-state, anti-diagonal-states
- pantry-aisles-short-walk (S7, L3): "Maximum Path Sum with Limited Vertical Moves" · topics: dynamic-programming, sliding-window · patterns: grid-dp, monotonic-deque, prefix-sums
- two-pickers-on-one-tape (S7, L2): "Two Grid Walkers Who Must Keep Their Distance" · topics: dynamic-programming, matrices · patterns: grid-dp, two-walkers-state
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Edit distance (insert, delete, replace) nikaalna
- Wildcard ? aur * matching karna
- Distinct subsequences gin-na (mod)
- Base cases ki table sahi banana
lesson: about 2,350 words of English and as many of Hinglish; 12 sections; 4 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori hai
 2. concept: Edit distance
 3. concept: Wildcard matching
 4. concept: Distinct subsequences
 5. concept: Base cases
 6. concept: '.' aur '*' wala pattern matching
 7. example: Hal kiye udaharan (C++ aur Java)
 8. concept: Dry run: kadam-kadam (visual)
 9. note: C++ aur Java: kya alag hai
10. misconception: Aam galtiyan aur galat-fehmiyan
11. interview: Interview aur contest me kaise aata hai
12. summary: Saar aur revision card
C++ notes (Hinglish): Khaali string wali row/column pehle bharo; '*' ka 'zero baar' wala case sabse aam galti.
Java notes (Hinglish): `int[n + 1][m + 1]` dp, khaali string wali row/column pehle; recursive memo me `String.substring` mat bhejo (har baar O(n) copy), index bhejo; `toCharArray()` ek baar.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S7/dp-edit-distance-matching/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `dp-lis`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S7 · dp-lis
stage: S7, Dynamic programming: recursion se table tak
stage target: CF 1400-1800 · interview medium-hard
module: s7-dp-classic (module 2 of 4 in S7); curriculum title: Classic DP parivaar
placement.module (English, use exactly): Classic DP families
chapter: dp-lis (chapter 5 of 7 in this module)
chapter title in the curriculum (Hinglish; write your own English title): LIS: sabse lamba badhta kram (O(n log n) bhi)
position base: 400 (the lesson at position 400; its problems at 401-412, easiest first)
problems: 12 = L1 2 (easy) · L2 7 (medium) · L3 3 (hard)
problem positions by level: L1 at 401-402 · L2 at 403-409 · L3 at 410-412
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1100-1900 (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: yes
prerequisites (chapter slugs): dp-1d, binary-search-boundaries
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- vegetable-truck-one-long-drive (S7, L3): "Cheapest Route with One Extra Long Jump Allowed" · topics: dynamic-programming, arrays · patterns: linear-dp, sliding-window-minimum, monotonic-queue, two-states
- harvester-rentals-with-idle-days (S7, L2): "Most Profit from Fixed Length Jobs with Gaps" · topics: dynamic-programming, arrays · patterns: linear-dp, take-or-skip, prefix-sums
- flooded-field-stone-hops (S7, L2): "Count Ways to Cross with Bounded Jumps" · topics: dynamic-programming, strings · patterns: linear-dp, count-ways, sliding-window-sum
- hilltop-in-terrain-grid (S4, L3): "Trace a Peak Search on Columns of a Grid" · topics: binary-search, matrix, arrays · patterns: peak-finding, binary-search-on-columns, precompute-per-column, invariant-proof
- kth-across-three-counters (S4, L3): "Kth Smallest From Prefixes of Three Sorted Lists" · topics: binary-search, arrays, sorting · patterns: binary-search-on-answer, first-true, upper-bound, precompute-counts
- median-of-two-shelves-segments (S4, L3): "Median of Ranges From Two Sorted Arrays" · topics: binary-search, arrays, sorting · patterns: partition-binary-search, first-true, lower-upper-bound
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- LIS O(n²) DP likhna
- LIS O(n log n) (tails + binary search) likhna
- LIS chhapna
- Bitonic aur divisible subset jaise roop hal karna
lesson: about 2,200 words of English and as many of Hinglish; 11 sections; 4 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori hai
 2. concept: LIS O(n²)
 3. concept: Tails array
 4. concept: LIS chhapna
 5. concept: Roop
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Aam galtiyan aur galat-fehmiyan
10. interview: Interview aur contest me kaise aata hai
11. summary: Saar aur revision card
C++ notes (Hinglish): lower_bound (strict) vs upper_bound (non-strict).
Java notes (Hinglish): Apna lowerBound; Collections.binarySearch ke return se bacho.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S7/dp-lis/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `dp-state-machines`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S7 · dp-state-machines
stage: S7, Dynamic programming: recursion se table tak
stage target: CF 1400-1800 · interview medium-hard
module: s7-dp-classic (module 2 of 4 in S7); curriculum title: Classic DP parivaar
placement.module (English, use exactly): Classic DP families
chapter: dp-state-machines (chapter 6 of 7 in this module)
chapter title in the curriculum (Hinglish; write your own English title): State machine DP: khareedo-becho, cooldown, k transactions
position base: 500 (the lesson at position 500; its problems at 501-510, easiest first)
problems: 10 = L1 2 (easy) · L2 6 (medium) · L3 2 (hard)
problem positions by level: L1 at 501-502 · L2 at 503-508 · L3 at 509-510
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1100-1900 (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: yes
prerequisites (chapter slugs): dp-1d
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- vegetable-truck-one-long-drive (S7, L3): "Cheapest Route with One Extra Long Jump Allowed" · topics: dynamic-programming, arrays · patterns: linear-dp, sliding-window-minimum, monotonic-queue, two-states
- harvester-rentals-with-idle-days (S7, L2): "Most Profit from Fixed Length Jobs with Gaps" · topics: dynamic-programming, arrays · patterns: linear-dp, take-or-skip, prefix-sums
- flooded-field-stone-hops (S7, L2): "Count Ways to Cross with Bounded Jumps" · topics: dynamic-programming, strings · patterns: linear-dp, count-ways, sliding-window-sum
- pipe-joining-longer-cost (S7, L2): "Merge Neighbouring Pipes with the Longer One's Cost" · topics: dynamic-programming, recursion · patterns: interval-dp, merge-cost
- garba-steps-chain-bonus (S7, L2): "Common Subsequence Score with a Streak Bonus" · topics: dynamic-programming, strings · patterns: longest-common-subsequence, ends-with-state
- spice-shelf-swap-fix (S7, L2): "Edit Distance with Adjacent Swaps and Own Costs" · topics: dynamic-programming, strings · patterns: edit-distance, adjacent-swap
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Har din ki state (holding/not) se DP likhna
- Cooldown aur fee wale roop hal karna
- Zyada se zyada k transactions sambhalna
- State diagram draw karna
lesson: about 2,100 words of English and as many of Hinglish; 11 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori hai
 2. concept: States pehchaano
 3. concept: Transitions
 4. concept: Cooldown aur fee
 5. concept: k transactions
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Aam galtiyan aur galat-fehmiyan
10. interview: Interview aur contest me kaise aata hai
11. summary: Saar aur revision card
C++ notes (Hinglish): dp[i][k][hold] memory; rolling arrays.
Java notes (Hinglish): long[][] rolling; INF ka dhyan.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S7/dp-state-machines/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `dohraao-dp-classic`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S7 · dohraao-dp-classic
stage: S7, Dynamic programming: recursion se table tak
stage target: CF 1400-1800 · interview medium-hard
module: s7-dp-classic (module 2 of 4 in S7); curriculum title: Classic DP parivaar
placement.module (English, use exactly): Classic DP families
chapter: dohraao-dp-classic (chapter 7 of 7 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Dohraao: classic DP parivaar (tags chhupe, timed mini-checkpoint)
position base: 600 (the lesson at position 600; its problems at 601-614, easiest first)
problems: 14 = L1 4 (easy) · L2 10 (medium)
problem positions by level: L1 at 601-604 · L2 at 605-614
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1300-1700 (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: yes
prerequisites (chapter slugs): dp-subset-sum, dp-knapsack, dp-lcs-family, dp-edit-distance-matching, dp-lis, dp-state-machines
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- three-mela-handcarts-fairest-loads (S7, L3): "Split Weights into Three Groups as Evenly as Possible" · topics: dynamic-programming, arrays · patterns: subset-sum, two-dimensional-reachability, partition, bitset
- farm-pump-skip-neighbour-fields (S7, L2): "Largest Sum at Most t Without Adjacent Elements" · topics: dynamic-programming, arrays · patterns: subset-sum, no-adjacent, bitset
- laddoo-boxes-fewest-packets-leftover (S7, L2): "Fewest Packets That Leave Remainder r" · topics: dynamic-programming, arrays, math · patterns: subset-sum, remainder-dp, fewest-items
- farm-machines-and-their-attachments (S7, L3): "Knapsack Where Add-ons Need Their Main Item" · topics: dynamic-programming, arrays · patterns: knapsack-01, dependent-items
- mela-profit-if-one-vendor-leaves (S7, L3): "Knapsack Answer with Each Item Removed in Turn" · topics: dynamic-programming, arrays · patterns: knapsack-01, prefix-suffix-dp
- two-suitcases-for-the-trip-home (S7, L2): "Knapsack with Two Bags" · topics: dynamic-programming, arrays · patterns: knapsack-01, two-bags
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Bina tag ke knapsack, LCS/edit, LIS aur state machine me se DP ka prakaar pehchaanna
- Har sawaal me pehle state aur transition likhna
- 30 minute ke timed mini-checkpoint me 5/8
lesson: about 1,300 words of English and as many of Hinglish; 10 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori hai: dohraao se yaad pakki
 2. concept: Is hisse me kya seekha (chhota saar)
 3. concept: Pattern pehchaano: kaunsa auzaar kab
 4. example: Mixed worked examples
 5. note: C++ aur Java: jaal ki list
 6. misconception: 10 sabse aam galtiyan
 7. concept: Timed mini-checkpoint: 30 minute ka niyam
 8. interview: Sawaal-jawab (samajh pakki karo)
 9. concept: Practice set ka tareeka (time ke saath)
10. summary: Saar aur revision card
C++ notes (Hinglish): Jaal: 0/1 knapsack me loop ki disha, dp ka type, local bada array.
Java notes (Hinglish): Jaal: recursive memo depth, long vs int, Arrays.fill 2D par.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S7/dohraao-dp-classic/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

### S7 module 3: Further forms of DP (`s7-dp-advanced-intro`)

#### `dp-intervals`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S7 · dp-intervals
stage: S7, Dynamic programming: recursion se table tak
stage target: CF 1400-1800 · interview medium-hard
module: s7-dp-advanced-intro (module 3 of 4 in S7); curriculum title: DP ke aage ke roop
placement.module (English, use exactly): Further forms of DP
chapter: dp-intervals (chapter 1 of 4 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Interval DP: range [i, j] par DP
position base: 0 (the lesson at position 0; its problems at 1-13, easiest first)
problems: 13 = L1 2 (easy) · L2 7 (medium) · L3 4 (hard)
problem positions by level: L1 at 1-2 · L2 at 3-9 · L3 at 10-13
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1100-2000 (spread evenly; the lower levels in the lower half)
asked in interviews: medium · ICPC: yes
prerequisites (chapter slugs): dp-lcs-family
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- travel-kth-longest-tour (S7, L3): "K-th Smallest Longest Common Subsequence" · topics: dynamic-programming, strings · patterns: two-string-dp, counting-distinct, kth-lexicographic
- border-beads-mirror-through-each (S7, L3): "Longest Palindromic Subsequence Through Each Position" · topics: dynamic-programming, strings · patterns: interval-dp, lcs-with-reverse, inside-outside
- festival-garland-count-shortest (S7, L2): "Count the Shortest Common Supersequences" · topics: dynamic-programming, strings · patterns: two-string-dp, counting, shortest-common-supersequence
- two-processions-separate-roads (S7, L3): "Two Non-Overlapping Grid Paths with Maximum Total" · topics: dynamic-programming, matrices · patterns: grid-dp, two-walkers-state, anti-diagonal-states
- pantry-aisles-short-walk (S7, L3): "Maximum Path Sum with Limited Vertical Moves" · topics: dynamic-programming, sliding-window · patterns: grid-dp, monotonic-deque, prefix-sums
- two-pickers-on-one-tape (S7, L2): "Two Grid Walkers Who Must Keep Their Distance" · topics: dynamic-programming, matrices · patterns: grid-dp, two-walkers-state
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Matrix chain multiplication ka dhaancha (i..j) likhna
- Palindrome partitioning ke min cuts nikaalna
- 'Aakhri kaun' wali soch lagana
- Interval DP ka loop kram (length se) samajhna
lesson: about 2,350 words of English and as many of Hinglish; 12 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori hai
 2. concept: Interval state
 3. concept: Matrix chain
 4. concept: Aakhri kaun
 5. concept: Loop ka kram
 6. concept: Do khiladi minimax DP: dono best khelte hain
 7. example: Hal kiye udaharan (C++ aur Java)
 8. concept: Dry run: kadam-kadam (visual)
 9. note: C++ aur Java: kya alag hai
10. misconception: Aam galtiyan aur galat-fehmiyan
11. interview: Interview aur contest me kaise aata hai
12. summary: Saar aur revision card
C++ notes (Hinglish): Length ke kram me bharo (len = 1 se n); dp[i][j] ka matlab ek line me likho; minimax me 'mera score − uska score' ek hi dp.
Java notes (Hinglish): `int[n][n]` (n ≤ 5000 par ~100 MB, dhyaan); length ke kram me bottom-up; recursive memo n ≈ 500 tak theek, usse bade par StackOverflowError ka khatra.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S7/dp-intervals/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `dp-on-trees-intro`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S7 · dp-on-trees-intro
stage: S7, Dynamic programming: recursion se table tak
stage target: CF 1400-1800 · interview medium-hard
module: s7-dp-advanced-intro (module 3 of 4 in S7); curriculum title: DP ke aage ke roop
placement.module (English, use exactly): Further forms of DP
chapter: dp-on-trees-intro (chapter 2 of 4 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Trees par DP: subtree se jawab
position base: 100 (the lesson at position 100; its problems at 101-109, easiest first)
problems: 9 = L1 2 (easy) · L2 4 (medium) · L3 3 (hard)
problem positions by level: L1 at 101-102 · L2 at 103-106 · L3 at 107-109
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1100-2000 (spread evenly; the lower levels in the lower half)
asked in interviews: medium · ICPC: yes
prerequisites (chapter slugs): dp-1d, trees-as-graphs-cp
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- vegetable-truck-one-long-drive (S7, L3): "Cheapest Route with One Extra Long Jump Allowed" · topics: dynamic-programming, arrays · patterns: linear-dp, sliding-window-minimum, monotonic-queue, two-states
- harvester-rentals-with-idle-days (S7, L2): "Most Profit from Fixed Length Jobs with Gaps" · topics: dynamic-programming, arrays · patterns: linear-dp, take-or-skip, prefix-sums
- flooded-field-stone-hops (S7, L2): "Count Ways to Cross with Bounded Jumps" · topics: dynamic-programming, strings · patterns: linear-dp, count-ways, sliding-window-sum
- shared-trench-from-any-substation (S6, L3): "Shared Length of Two Tree Paths from One Source" · topics: trees, graphs · patterns: lowest-common-ancestor, binary-lifting, tree-distance
- headworks-site-with-least-relining (S6, L3): "Best Root with the Fewest Edge Metres Reversed" · topics: trees, graphs, dynamic-programming · patterns: rerooting, edge-direction
- longest-test-route-one-old-cable (S6, L2): "Longest Tree Path with at Most One Old Edge" · topics: trees, graphs, dynamic-programming · patterns: tree-dp, tree-diameter
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Tree par max independent set nikaalna
- Subtree DP (size, sum) likhna
- Diameter DP se nikaalna
- Rerooting ka pehla idea samajhna
lesson: about 2,100 words of English and as many of Hinglish; 11 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori hai
 2. concept: Subtree state
 3. concept: Independent set
 4. concept: Diameter
 5. concept: Rerooting ka idea
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Aam galtiyan aur galat-fehmiyan
10. interview: Interview aur contest me kaise aata hai
11. summary: Saar aur revision card
C++ notes (Hinglish): DFS se dp; 10^5 depth theek.
Java notes (Hinglish): Gehre tree par iterative DFS order (BFS order ulta).
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S7/dp-on-trees-intro/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `dp-bitmask-intro`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S7 · dp-bitmask-intro
stage: S7, Dynamic programming: recursion se table tak
stage target: CF 1400-1800 · interview medium-hard
module: s7-dp-advanced-intro (module 3 of 4 in S7); curriculum title: DP ke aage ke roop
placement.module (English, use exactly): Further forms of DP
chapter: dp-bitmask-intro (chapter 3 of 4 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Bitmask DP ka parichay: chhote n par subsets
position base: 200 (the lesson at position 200; its problems at 201-209, easiest first)
problems: 9 = L2 6 (medium) · L3 3 (hard)
problem positions by level: L2 at 201-206 · L3 at 207-209
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1600-2000 (spread evenly; the lower levels in the lower half)
asked in interviews: low · ICPC: yes
prerequisites (chapter slugs): dp-knapsack, bitmask-subsets-and-xor-tricks
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- farm-machines-and-their-attachments (S7, L3): "Knapsack Where Add-ons Need Their Main Item" · topics: dynamic-programming, arrays · patterns: knapsack-01, dependent-items
- mela-profit-if-one-vendor-leaves (S7, L3): "Knapsack Answer with Each Item Removed in Turn" · topics: dynamic-programming, arrays · patterns: knapsack-01, prefix-suffix-dp
- two-suitcases-for-the-trip-home (S7, L2): "Knapsack with Two Bags" · topics: dynamic-programming, arrays · patterns: knapsack-01, two-bags
- shortest-stretch-or-at-least-k (S4, L3): "Shortest Subarray With OR at Least K" · topics: bit-manipulation, two-pointers, sliding-window · patterns: per-bit-counts, shrinkable-window, monotone-or
- distinct-or-of-stretches (S4, L3): "Count Distinct OR Values of All Subarrays" · topics: bit-manipulation, arrays · patterns: ors-ending-here, monotone-bitwise-chain, dedupe-adjacent
- closest-xor-pair (S4, L2): "Smallest XOR of Any Pair" · topics: bit-manipulation, sorting · patterns: highest-differing-bit, sort-then-adjacent
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- n ≤ 20 par subset ko state banana
- Har shehar ek baar (travelling) DP likhna
- Assignment sawaal 2^n · n me hal karna
- 2^20 × n memory ka hisaab lagana
lesson: about 2,100 words of English and as many of Hinglish; 11 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori hai
 2. concept: Mask = subset
 3. concept: Travelling DP
 4. concept: Assignment
 5. concept: Memory ka hisaab
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Aam galtiyan aur galat-fehmiyan
10. interview: Contest me kaise pehchaanein
11. summary: Saar aur revision card
C++ notes (Hinglish): dp[1 << n] (n ≤ 20 par 10^6 entries theek); `__builtin_popcount`; `1 << n` ko int me n ≤ 30.
Java notes (Hinglish): `Integer.bitCount`; long[] dp[1 << n] memory dekho; 1L << n agar n > 30.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S7/dp-bitmask-intro/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `dp-counting-and-dags`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S7 · dp-counting-and-dags
stage: S7, Dynamic programming: recursion se table tak
stage target: CF 1400-1800 · interview medium-hard
module: s7-dp-advanced-intro (module 3 of 4 in S7); curriculum title: DP ke aage ke roop
placement.module (English, use exactly): Further forms of DP
chapter: dp-counting-and-dags (chapter 4 of 4 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Ginti DP aur DAG par DP: modulo aur double count se bachna
position base: 300 (the lesson at position 300; its problems at 301-310, easiest first)
problems: 10 = L1 2 (easy) · L2 5 (medium) · L3 3 (hard)
problem positions by level: L1 at 301-302 · L2 at 303-307 · L3 at 308-310
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1100-1900 (spread evenly; the lower levels in the lower half)
asked in interviews: medium · ICPC: yes
prerequisites (chapter slugs): dp-grids, topological-sort, modular-arithmetic-and-fast-power
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- two-processions-separate-roads (S7, L3): "Two Non-Overlapping Grid Paths with Maximum Total" · topics: dynamic-programming, matrices · patterns: grid-dp, two-walkers-state, anti-diagonal-states
- pantry-aisles-short-walk (S7, L3): "Maximum Path Sum with Limited Vertical Moves" · topics: dynamic-programming, sliding-window · patterns: grid-dp, monotonic-deque, prefix-sums
- two-pickers-on-one-tape (S7, L2): "Two Grid Walkers Who Must Keep Their Distance" · topics: dynamic-programming, matrices · patterns: grid-dp, two-walkers-state
- longest-rule-list-that-works (S6, L3): "Longest Prefix of Rules That Has No Cycle" · topics: graphs, topological-sort, binary-search, heap · patterns: binary-search-on-answer, topological-sort, min-heap
- earliest-and-latest-gate-turn (S6, L3): "Earliest and Latest Position in Any Topological Order" · topics: graphs, topological-sort, bitset · patterns: topological-sort, reachability, bitset
- ant-nest-least-late-room (S6, L3): "Smallest Maximum Lateness with Task Dependencies" · topics: graphs, topological-sort, greedy, heap · patterns: reverse-topological-sort, max-heap, exchange-argument
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- DAG par longest/shortest path aur ways (mod) nikale
- Ginti DP me order fix kar ke double count se bache
- 'Pehla kadam' tareeka lagaye
- Prefix sums se DP transition tez kare
lesson: about 2,200 words of English and as many of Hinglish; 12 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori: kahan kaam aata hai
 2. concept: Topological order = DP order
 3. concept: Paths ginti mod
 4. concept: Double count se bachna
 5. concept: Prefix sum se transition
 6. concept: Partition ginti
 7. example: Hal kiye udaharan (C++ aur Java)
 8. concept: Dry run: kadam-kadam (visual)
 9. note: C++ aur Java: kya alag hai
10. misconception: Aam galtiyan aur galat-fehmiyan
11. interview: Interview aur contest me kaise aata hai
12. summary: Saar aur revision card
C++ notes (Hinglish): `dp[v] = (dp[v] + dp[u]) % MOD`; minus me negative mod ka dhyaan.
Java notes (Hinglish): `long dp`; `(a - b + MOD) % MOD`.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S7/dp-counting-and-dags/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

### S7 module 4: DP revision (`s7-dp-review`)

#### `dp-pattern-recognition`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S7 · dp-pattern-recognition
stage: S7, Dynamic programming: recursion se table tak
stage target: CF 1400-1800 · interview medium-hard
module: s7-dp-review (module 4 of 4 in S7); curriculum title: DP ka dohraao
placement.module (English, use exactly): DP revision
chapter: dp-pattern-recognition (chapter 1 of 1 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Kaunsa DP? pehchaan ka abhyaas (bina topic tag)
position base: 0 (the lesson at position 0; its problems at 1-26, easiest first)
problems: 26 = L2 18 (medium) · L3 8 (hard)
problem positions by level: L2 at 1-18 · L3 at 19-26
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1300-1800
rating buckets (rating: problems): 1300: 3 · 1400: 4 · 1500: 4 · 1600: 4 · 1700: 3 · 1800: 8
asked in interviews: high · ICPC: yes
prerequisites (chapter slugs): dohraao-dp-classic, dp-intervals, dp-on-trees-intro, dp-bitmask-intro, dp-counting-and-dags, ladder-1400-1600
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- kiln-cart-narrowing-stack (S7, L2): "Priciest Stack of Pots Within a Weight Limit" · topics: dynamic-programming, arrays · patterns: chain-knapsack
- trek-diaries-shared-stretches (S7, L2): "Longest Common Blocks of at Least K Letters" · topics: dynamic-programming, strings · patterns: lcs-with-minimum-block-length
- projector-two-halls-dark-evening (S7, L2): "Best Earning with at Most K Costly Moves" · topics: dynamic-programming, arrays · patterns: state-machine-with-limited-switches
- cricket-circle-merge-gap-cost (S7, L3): "Merge Adjacent Groups in a Circle at Least Cost" · topics: dynamic-programming · patterns: interval-dp, circular-interval, merge-cost
- wedding-table-exact-ribbons (S7, L3): "Best Exactly k Non-Crossing Pairs Around a Circle" · topics: dynamic-programming · patterns: interval-dp, non-crossing-pairs, count-in-state
- boat-nets-current-spoil-least (S7, L3): "Visit All Points with Least Waiting Loss" · topics: dynamic-programming · patterns: interval-dp, two-ended-state
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Bina topic tag ke 1300-1800 band ke sawaalon me sahi technique pehchaane
- Contest jaisi time-limit me sawaalon ka kram aur samay tay kare
- Har galat ya adhoore sawaal ko 24 ghante me upsolve karke galti-diary me likhe
- Is stage ke 10 sabse aam jaal pehchaan kar unse bache
lesson: about 1,800 words of English and as many of Hinglish; 12 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: no
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Is set ka lakshya
 2. concept: Topic chhupa kyun: contest aur interview jaisa abhyaas
 3. concept: Kram aur time plan (kab hint, kab editorial)
 4. concept: Pattern pehchaano: clue se auzaar (nakshaa)
 5. concept: State likhne ke 4 sawaal: kya badal raha hai, kya chahiye, kya choices, base kya
 6. concept: DP ke parivaar ka nakshaa: 1D, grid, knapsack, strings, LIS, interval, tree, mask, ginti
 7. example: Mixed worked examples
 8. misconception: 10 sabse aam galtiyan (is stage ki)
 9. concept: Upsolve aur galti-diary
10. note: C++ aur Java: jaal ki list
11. interview: Sawaal-jawab: contest aur interview me
12. summary: Saar aur revision card
C++ notes (Hinglish): DP ke C++ jaal: stack par bada array, memset sirf 0/-1, unordered_map memo dheema.
Java notes (Hinglish): DP ke Java jaal: recursive memo ki gehrai, long[] fill, HashMap memo me boxing.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S7/dp-pattern-recognition/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

## S8: Interview mastery: design rounds, pattern pehchaan, OA aur mocks (job raasta)

Target: SDE-1 / new grad: FAANG/MAANG aur top startups ke coding rounds: OA + phone screen + onsite (45 min me 2 medium ya 1 medium + 1 hard) + design-DS aur machine coding.

### S8 module 1: The interview method (`s8-interview-method`)

#### `coding-interview-process`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S8 · coding-interview-process
stage: S8, Interview mastery: design rounds, pattern pehchaan, OA aur mocks (job raasta)
stage target: SDE-1 / new grad: FAANG/MAANG aur top startups ke coding rounds: OA + phone screen + onsite (45 min me 2 medium ya 1 medium + 1 hard) + design-DS aur machine coding
module: s8-interview-method (module 1 of 5 in S8); curriculum title: Interview ka tareeka
placement.module (English, use exactly): The interview method
chapter: coding-interview-process (chapter 1 of 3 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Coding interview II: follow-ups, atakna, hints aur 45 minute ka script
position base: 0 (the lesson at position 0; its problems at 1-4, easiest first)
problems: 4 = L2 4 (medium)
problem positions by level: L2 at 1-4
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): - (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: no
prerequisites (chapter slugs): dp-pattern-recognition, interview-basics-and-mock-rubric
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- ration-tins-with-one-pouch (S7, L3): "Bounded Knapsack with a Pouch Weight per Kind" · topics: dynamic-programming, queues · patterns: bounded-knapsack, monotonic-queue
- best-one-way-outing-from-each-camp (S7, L3): "Best One-Way Path Score from Every Tree Node" · topics: dynamic-programming, trees · patterns: rerooting, two-pass-tree-dp
- guest-list-fix-in-blocks (S7, L3): "Edit Distance with Block Insert and Delete Costs" · topics: dynamic-programming, strings · patterns: edit-distance, affine-gap-states
- rotate-matrix-quarter (S3, L1): "Rotate a Grid Through Many Quarter Turns" · topics: matrices, implementation, math · patterns: rotate-grid
- first-unique-order-id (S3, L1): "First Id Seen Exactly Once After Each Order" · topics: queues, hashing, strings · patterns: first-unique-in-stream
- merge-and-distinct-marks (S3, L1): "Merged Sorted Scores and Their Distinct Values" · topics: two-pointers, sorting, implementation · patterns: merge-sorted-lists
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- 45 minute ka poora script (clarify → examples → brute → optimize → code → test) bina rukawat chalaye
- Atak jaane par kya bolein aur hint kaise pakdein, iska plan rakhe
- Follow-ups (stream, kam memory, bahut queries) par apna hal badle
- Code likhte hue English me bole aur ant me dry run kare
- Rubric ke 4 khaanon me apni kamzori pehchaan kar mock plan banaye
lesson: about 2,450 words of English and as many of Hinglish; 15 sections; 3 worked examples (each a whole program in C++ and in Java); 10 quiz questions (5 of them revise the previous stage); dry-run slides: no
previous stage, for the 5 revision questions: S7, Dynamic programming: recursion se table tak; its modules: DP foundations · Classic DP families · Further forms of DP · DP revision; its chapters: dp-introduction, dp-from-recursion-drills, dp-1d, dp-grids, dp-subset-sum, dp-knapsack, dp-lcs-family, dp-edit-distance-matching, dp-lis, dp-state-machines, dohraao-dp-classic, dp-intervals, dp-on-trees-intro, dp-bitmask-intro, dp-counting-and-dags, dp-pattern-recognition
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori: kahan kaam aata hai
 2. concept: Rubric ka dohraao (S3 se) aur 'hire' ka matlab
 3. concept: Pehle 5 minute: clarify
 4. concept: Examples aur brute force
 5. concept: Optimize: hints sunna
 6. concept: Code likhte hue bolna
 7. concept: Test aur dry run
 8. concept: Follow-ups aur hints: interviewer ka agla sawaal
 9. concept: Phas gaye to kya karein
10. concept: English me think-aloud II: follow-up aur trade-off ke vaakya
11. example: Hal kiye udaharan
12. note: C++ aur Java: kya alag hai
13. misconception: Aam galtiyan aur galat-fehmiyan
14. interview: Interview me kaise poocha jaata hai
15. summary: Saar aur revision card
C++ notes (Hinglish): Interview me `bits/stdc++.h` aur macros se bacho; saaf naam, `const&`.
Java notes (Hinglish): Jab tak na kahein, poora class boilerplate mat likho; pehle method signature; `Map`/`List` interface types.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S8/coding-interview-process/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `clean-code-and-self-testing`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S8 · clean-code-and-self-testing
stage: S8, Interview mastery: design rounds, pattern pehchaan, OA aur mocks (job raasta)
stage target: SDE-1 / new grad: FAANG/MAANG aur top startups ke coding rounds: OA + phone screen + onsite (45 min me 2 medium ya 1 medium + 1 hard) + design-DS aur machine coding
module: s8-interview-method (module 1 of 5 in S8); curriculum title: Interview ka tareeka
placement.module (English, use exactly): The interview method
chapter: clean-code-and-self-testing (chapter 2 of 3 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Saaf interview code aur khud test karna
position base: 100 (the lesson at position 100; its problems at 101-105, easiest first)
problems: 5 = L2 5 (medium)
problem positions by level: L2 at 101-105
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1300-1700 (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: no
prerequisites (chapter slugs): coding-interview-process
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- doctor-leave-longest-empty-ward (S8, L2): "Longest Uncovered Time After Removing One Shift" · topics: sorting, intervals · patterns: sweep-line, exactly-one-owner
- shortest-run-of-repeat-apps (S8, L2): "Shortest Window with k Repeated Values" · topics: arrays, hashing, two-pointers · patterns: shrinking-window, frequency-count
- game-score-with-one-shield (S8, L2): "Best Streak Ending at Each Match with One Shield" · topics: arrays, dynamic-programming · patterns: running-best-state, streaming-dp
- ration-tins-with-one-pouch (S7, L3): "Bounded Knapsack with a Pouch Weight per Kind" · topics: dynamic-programming, queues · patterns: bounded-knapsack, monotonic-queue
- best-one-way-outing-from-each-camp (S7, L3): "Best One-Way Path Score from Every Tree Node" · topics: dynamic-programming, trees · patterns: rerooting, two-pass-tree-dp
- guest-list-fix-in-blocks (S7, L3): "Edit Distance with Block Insert and Delete Costs" · topics: dynamic-programming, strings · patterns: edit-distance, affine-gap-states
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Naam, helper functions aur early return se padhne layak code likhe
- Edge cases ke liye guard clauses lagaye
- C++ aur Java ke interview idioms (`auto&`, range-for, `var`, enhanced for) sahi use kare
- Aam bugs ki checklist se apna code khud review kare
lesson: about 2,000 words of English and as many of Hinglish; 13 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori: kahan kaam aata hai
 2. concept: Padhne layak code
 3. concept: Helpers aur decomposition
 4. concept: Guard clauses
 5. concept: Bhasha ke idioms (C++ vs Java)
 6. concept: Self-review checklist
 7. concept: Doc/whiteboard par likhna
 8. example: Hal kiye udaharan (C++ aur Java)
 9. concept: Dry run: kadam-kadam (visual)
10. note: C++ aur Java: kya alag hai
11. misconception: Aam galtiyan aur galat-fehmiyan
12. interview: Interview me kaise poocha jaata hai
13. summary: Saar aur revision card
C++ notes (Hinglish): Range-for me `auto&` (copy se bacho); structured bindings; const correctness; raw pointers kam.
Java notes (Hinglish): `final`, local `var`, enhanced for; `Map.Entry`; `Optional` sirf return me; checked exceptions mat failao.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S8/clean-code-and-self-testing/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `complexity-communication-and-tradeoffs`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S8 · complexity-communication-and-tradeoffs
stage: S8, Interview mastery: design rounds, pattern pehchaan, OA aur mocks (job raasta)
stage target: SDE-1 / new grad: FAANG/MAANG aur top startups ke coding rounds: OA + phone screen + onsite (45 min me 2 medium ya 1 medium + 1 hard) + design-DS aur machine coding
module: s8-interview-method (module 1 of 5 in S8); curriculum title: Interview ka tareeka
placement.module (English, use exactly): The interview method
chapter: complexity-communication-and-tradeoffs (chapter 3 of 3 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Complexity aur trade-offs bolna: follow-ups ke saath
position base: 200 (the lesson at position 200; its problems at 201-204, easiest first)
problems: 4 = L2 4 (medium)
problem positions by level: L2 at 201-204
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): - (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: no
prerequisites (chapter slugs): coding-interview-process, amortized-and-recurrence-analysis
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- doctor-leave-longest-empty-ward (S8, L2): "Longest Uncovered Time After Removing One Shift" · topics: sorting, intervals · patterns: sweep-line, exactly-one-owner
- shortest-run-of-repeat-apps (S8, L2): "Shortest Window with k Repeated Values" · topics: arrays, hashing, two-pointers · patterns: shrinking-window, frequency-count
- game-score-with-one-shield (S8, L2): "Best Streak Ending at Each Match with One Shield" · topics: arrays, dynamic-programming · patterns: running-best-state, streaming-dp
- piggy-bank-fair-fee (S5, L2): "Smallest Fixed Fee That Pays for Array Growth" · topics: complexity, arrays, math · patterns: potential-method, amortized-analysis, dynamic-array, operation-counting
- dabba-queue-bulk-moves (S5, L2): "Queue from Two Stacks with Bulk Commands" · topics: complexity, queue, stack · patterns: two-stack-queue, amortized-analysis, operation-counting, potential-method
- thali-rack-bulk-resize (S5, L2): "Count Moves of a Doubling and Halving Array" · topics: complexity, arrays · patterns: dynamic-array, amortized-analysis, potential-method, operation-counting
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Amortized aur recurrence wale hisaab (S5 se) ko interview ki bhasha me 2 line me bole
- Time-space trade-off interviewer ko saaf bataye
- Follow-up (stream, kam memory, bahut queries, kai machines) par design badle
- Chhupe kharch (copy, boxing, O(n) library calls) ko complexity me gine
lesson: about 1,800 words of English and as many of Hinglish; 10 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: no
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori: kahan kaam aata hai
 2. concept: Complexity 30 second me kaise bolein
 3. concept: Amortized aur recurrence: interview wala roop (S5 ka dohraao)
 4. concept: Trade-offs kaise bolein
 5. concept: Follow-ups: data stream, memory limit, kai machines
 6. example: Hal kiye udaharan
 7. note: C++ aur Java: kya alag hai
 8. misconception: Aam galtiyan aur galat-fehmiyan
 9. interview: Interview me kaise poocha jaata hai
10. summary: Saar aur revision card
C++ notes (Hinglish): Container growth aur chhupi copies ko complexity me gino.
Java notes (Hinglish): Boxing, String concat, chhupi O(n) calls (`List.contains`) ko gino.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S8/complexity-communication-and-tradeoffs/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

### S8 module 2: The data structure design round (`s8-design-ds`)

#### `design-lru-cache`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S8 · design-lru-cache
stage: S8, Interview mastery: design rounds, pattern pehchaan, OA aur mocks (job raasta)
stage target: SDE-1 / new grad: FAANG/MAANG aur top startups ke coding rounds: OA + phone screen + onsite (45 min me 2 medium ya 1 medium + 1 hard) + design-DS aur machine coding
module: s8-design-ds (module 2 of 5 in S8); curriculum title: Data structure design round
placement.module (English, use exactly): The data structure design round
chapter: design-lru-cache (chapter 1 of 7 in this module)
chapter title in the curriculum (Hinglish; write your own English title): LRU cache design: hash map + doubly linked list
position base: 0 (the lesson at position 0; its problems at 1-5, easiest first)
problems: 5 = L2 4 (medium) · L3 1 (hard)
problem positions by level: L2 at 1-4 · L3 at 5
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): - (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: no
prerequisites (chapter slugs): doubly-and-circular-lists, hash-sets-and-maps, classes-and-objects-for-dsa
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- carrom-circle-knockout (S5, L2): "Rounds of Removing Local Minimums in a Circle" · topics: linked-list · patterns: circular-list, doubly-linked-list
- annual-day-act-blocks (S5, L2): "Move a Block of a List After Another Element" · topics: linked-list · patterns: doubly-linked-list, sentinel-nodes
- trek-buddy-roster (S5, L2): "Deep Copy a Linked List with Extra Pointers" · topics: linked-list · patterns: random-pointer-copy, hash-map-plus-list
- anagram-window-count (S3, L2): "Find All Anagram Windows of a Word" · topics: hashing, strings, sliding-window · patterns: fixed-window, count-array, matched-counter
- two-pair-sum-exists (S3, L2): "Find Two Disjoint Pairs with Equal Sum" · topics: hashing, arrays · patterns: pair-sum-map, first-occurrence, early-exit
- subarray-sum-count (S3, L2): "Count Subarrays with Sum Exactly K" · topics: hashing, arrays, prefix-sums · patterns: prefix-sum-count-map, count-earlier-matches
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- get/put O(1) wala LRU design samjhaye aur likhe
- Sentinel nodes se edge cases hataye
- Java `LinkedHashMap` (accessOrder, removeEldestEntry) aur C++ `list` + `unordered_map<key, iterator>` dono tareeke jaane
- Capacity 1, maujooda key update jaise edge cases test kare
lesson: about 2,200 words of English and as many of Hinglish; 13 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori: kahan kaam aata hai
 2. concept: Cache aur eviction
 3. concept: O(1) ke liye kaunse do dhaanche
 4. concept: Doubly list + map: code
 5. concept: Library shortcut: LinkedHashMap / list::splice
 6. concept: Edge cases aur testing
 7. interview: Interviewer ke follow-ups (thread-safe, TTL)
 8. example: Hal kiye udaharan (C++ aur Java)
 9. concept: Dry run: kadam-kadam (visual)
10. note: C++ aur Java: kya alag hai
11. misconception: Aam galtiyan aur galat-fehmiyan
12. interview: Interview me kaise poocha jaata hai
13. summary: Saar aur revision card
C++ notes (Hinglish): `list<pair<int,int>>` + `unordered_map<int, list<pair<int,int>>::iterator>`; `splice` se O(1) move.
Java notes (Hinglish): `new LinkedHashMap<>(cap, 0.75f, true)` + `removeEldestEntry`; interview me apna Node class bhi likhna aana chahiye.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S8/design-lru-cache/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `design-lfu-and-time-based`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S8 · design-lfu-and-time-based
stage: S8, Interview mastery: design rounds, pattern pehchaan, OA aur mocks (job raasta)
stage target: SDE-1 / new grad: FAANG/MAANG aur top startups ke coding rounds: OA + phone screen + onsite (45 min me 2 medium ya 1 medium + 1 hard) + design-DS aur machine coding
module: s8-design-ds (module 2 of 5 in S8); curriculum title: Data structure design round
placement.module (English, use exactly): The data structure design round
chapter: design-lfu-and-time-based (chapter 2 of 7 in this module)
chapter title in the curriculum (Hinglish; write your own English title): LFU cache aur versioned key-value store
position base: 100 (the lesson at position 100; its problems at 101-105, easiest first)
problems: 5 = L2 2 (medium) · L3 3 (hard)
problem positions by level: L2 at 101-102 · L3 at 103-105
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): - (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: no
prerequisites (chapter slugs): design-lru-cache, ordered-sets-and-maps
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- live-scores-that-go-stale (S8, L3): "Design an LRU Cache with Expiry Time" · topics: design, hashing, linked-list · patterns: hash-map-plus-list, doubly-linked-list, expiry-queue
- hospital-desk-and-cupboard-files (S8, L2): "Design a Two-Level LRU Store" · topics: design, hashing, linked-list · patterns: hash-map-plus-list, doubly-linked-list, two-level-store
- billing-machine-price-memory (S8, L2): "Design an LRU Cache with Item Sizes" · topics: design, hashing, linked-list · patterns: hash-map-plus-list, doubly-linked-list, amortized-eviction
- k-nearest-after-updates (S3, L2): "K Nearest Values in a Changing Set" · topics: ordered-set, two-pointers · patterns: walk-outward-from-lower-bound, two-neighbour-check
- merge-bookings-online (S3, L2): "Busy Blocks and Seconds After Each Booking" · topics: ordered-map, intervals · patterns: merge-intervals-online, erase-while-iterating
- best-ticket-for-each (S3, L2): "Give Each Family the Costliest Room That Works" · topics: ordered-set, sorting, greedy · patterns: offline-sweep, floor-query
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- LFU O(1) (freq → list, minFreq) design kare
- Versioned store me floor lookup (TreeMap / upper_bound / binary search) kare
- Versions wala array design kare
- Design ke trade-offs (memory vs time) bataye
lesson: about 2,200 words of English and as many of Hinglish; 13 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori: kahan kaam aata hai
 2. concept: LFU: frequency buckets
 3. concept: minFreq ka hisaab
 4. concept: Versioned store: time ke saath values
 5. concept: Floor lookup
 6. concept: Versions wala array
 7. concept: Trade-offs
 8. example: Hal kiye udaharan (C++ aur Java)
 9. concept: Dry run: kadam-kadam (visual)
10. note: C++ aur Java: kya alag hai
11. misconception: Aam galtiyan aur galat-fehmiyan
12. interview: Interview me kaise poocha jaata hai
13. summary: Saar aur revision card
C++ notes (Hinglish): `unordered_map<int, list<int>>` freq buckets; har key ke `vector<pair<int,string>>` + `upper_bound`.
Java notes (Hinglish): `HashMap<Integer, LinkedHashSet<Integer>>` buckets; `TreeMap<Integer,String>.floorEntry`.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S8/design-lfu-and-time-based/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `design-iterators-and-streams`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S8 · design-iterators-and-streams
stage: S8, Interview mastery: design rounds, pattern pehchaan, OA aur mocks (job raasta)
stage target: SDE-1 / new grad: FAANG/MAANG aur top startups ke coding rounds: OA + phone screen + onsite (45 min me 2 medium ya 1 medium + 1 hard) + design-DS aur machine coding
module: s8-design-ds (module 2 of 5 in S8); curriculum title: Data structure design round
placement.module (English, use exactly): The data structure design round
chapter: design-iterators-and-streams (chapter 3 of 7 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Iterators aur data streams: peeking, flatten, moving average, median
position base: 200 (the lesson at position 200; its problems at 201-207, easiest first)
problems: 7 = L2 5 (medium) · L3 2 (hard)
problem positions by level: L2 at 201-205 · L3 at 206-207
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): - (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: no
prerequisites (chapter slugs): design-lru-cache, priority-queue-patterns
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- live-scores-that-go-stale (S8, L3): "Design an LRU Cache with Expiry Time" · topics: design, hashing, linked-list · patterns: hash-map-plus-list, doubly-linked-list, expiry-queue
- hospital-desk-and-cupboard-files (S8, L2): "Design a Two-Level LRU Store" · topics: design, hashing, linked-list · patterns: hash-map-plus-list, doubly-linked-list, two-level-store
- billing-machine-price-memory (S8, L2): "Design an LRU Cache with Item Sizes" · topics: design, hashing, linked-list · patterns: hash-map-plus-list, doubly-linked-list, amortized-eviction
- repair-desk-urgent-first (S5, L3): "Preemptive Priority Scheduling on One Desk" · topics: heap, simulation, sorting · patterns: event-simulation, greedy-with-heap
- bank-flow-window-median (S5, L3): "Median of Every Window of K Days" · topics: heap, arrays, sliding-window · patterns: two-heaps, running-median, lazy-deletion
- haveli-roof-rainwater (S5, L3): "Trap Rain Water on a 2D Height Grid" · topics: heap, matrix, graphs · patterns: greedy-with-heap
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- hasNext/next wala iterator wrapper banaye
- Nested list ko lazy flatten kare (stack se)
- Stream par moving average, running median, top-k rakhe
- Lazy vs eager ka trade-off bataye
lesson: about 2,200 words of English and as many of Hinglish; 13 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori: kahan kaam aata hai
 2. concept: Iterator kya hai
 3. concept: Peeking wrapper
 4. concept: Nested flatten: stack
 5. concept: Round-robin iterator
 6. concept: Stream: moving average, median, top-k
 7. concept: Lazy vs eager
 8. example: Hal kiye udaharan (C++ aur Java)
 9. concept: Dry run: kadam-kadam (visual)
10. note: C++ aur Java: kya alag hai
11. misconception: Aam galtiyan aur galat-fehmiyan
12. interview: Interview me kaise poocha jaata hai
13. summary: Saar aur revision card
C++ notes (Hinglish): Iterator class khud banate hain (STL iterator concepts alag cheez hai); window ke liye `deque`.
Java notes (Hinglish): `implements Iterator<Integer>`; contract: bina element ke `next()` par `NoSuchElementException`.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S8/design-iterators-and-streams/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `design-randomized-and-counters`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S8 · design-randomized-and-counters
stage: S8, Interview mastery: design rounds, pattern pehchaan, OA aur mocks (job raasta)
stage target: SDE-1 / new grad: FAANG/MAANG aur top startups ke coding rounds: OA + phone screen + onsite (45 min me 2 medium ya 1 medium + 1 hard) + design-DS aur machine coding
module: s8-design-ds (module 2 of 5 in S8); curriculum title: Data structure design round
placement.module (English, use exactly): The data structure design round
chapter: design-randomized-and-counters (chapter 4 of 7 in this module)
chapter title in the curriculum (Hinglish; write your own English title): O(1) randomized set, hit counter, rate limiter
position base: 300 (the lesson at position 300; its problems at 301-305, easiest first)
problems: 5 = L2 4 (medium) · L3 1 (hard)
problem positions by level: L2 at 301-304 · L3 at 305
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): - (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: no
prerequisites (chapter slugs): design-lru-cache, queue-deque-applications
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- live-scores-that-go-stale (S8, L3): "Design an LRU Cache with Expiry Time" · topics: design, hashing, linked-list · patterns: hash-map-plus-list, doubly-linked-list, expiry-queue
- hospital-desk-and-cupboard-files (S8, L2): "Design a Two-Level LRU Store" · topics: design, hashing, linked-list · patterns: hash-map-plus-list, doubly-linked-list, two-level-store
- billing-machine-price-memory (S8, L2): "Design an LRU Cache with Item Sizes" · topics: design, hashing, linked-list · patterns: hash-map-plus-list, doubly-linked-list, amortized-eviction
- washing-machine-turns (S5, L2): "Finish Times Under Round-Robin Turns" · topics: queue · patterns: round-robin, simulation
- carrom-turn-queue (S5, L2): "Round-Robin Turns with Players Leaving" · topics: queue · patterns: round-robin, amortized-analysis, simulation
- mess-line-about-turn (S5, L2): "Deque with Reverse and Index Queries" · topics: deque, queue · patterns: deque, circular-buffer
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Insert/delete/getRandom O(1) (array + index map, aakhri se swap) banaye
- Duplicates ke saath randomized collection sambhale
- Hit counter aur sliding-log rate limiter design kare
- Seeded randomness se testing samjhe
lesson: about 2,000 words of English and as many of Hinglish; 12 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori: kahan kaam aata hai
 2. concept: Array + map: aakhri se swap
 3. concept: Duplicates ke saath
 4. concept: Hit counter: circular buckets
 5. concept: Rate limiter: fixed window vs sliding log
 6. concept: Seeded randomness aur testing
 7. example: Hal kiye udaharan (C++ aur Java)
 8. concept: Dry run: kadam-kadam (visual)
 9. note: C++ aur Java: kya alag hai
10. misconception: Aam galtiyan aur galat-fehmiyan
11. interview: Interview me kaise poocha jaata hai
12. summary: Saar aur revision card
C++ notes (Hinglish): `vector` + `unordered_map<int,int>` index; seeded `mt19937`.
Java notes (Hinglish): `ArrayList` + `HashMap`; aakhri index se `remove` O(1); `new Random(seed)`.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S8/design-randomized-and-counters/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `randomized-and-math-for-interviews`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S8 · randomized-and-math-for-interviews
stage: S8, Interview mastery: design rounds, pattern pehchaan, OA aur mocks (job raasta)
stage target: SDE-1 / new grad: FAANG/MAANG aur top startups ke coding rounds: OA + phone screen + onsite (45 min me 2 medium ya 1 medium + 1 hard) + design-DS aur machine coding
module: s8-design-ds (module 2 of 5 in S8); curriculum title: Data structure design round
placement.module (English, use exactly): The data structure design round
chapter: randomized-and-math-for-interviews (chapter 5 of 7 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Randomized aur maths ke interview sawaal: shuffle, reservoir, weighted pick, bade numbers
position base: 400 (the lesson at position 400; its problems at 401-408, easiest first)
problems: 8 = L2 6 (medium) · L3 2 (hard)
problem positions by level: L2 at 401-406 · L3 at 407-408
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1200-1700 (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: no
prerequisites (chapter slugs): design-randomized-and-counters, binary-search-basics, prefix-sums
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- league-fan-raffle-tickets (S8, L3): "Insert, Delete and Get Random with Duplicates" · topics: design, hashing, arrays · patterns: array-plus-index-map, swap-with-last, duplicates, randomized-collection
- workout-cards-no-repeat (S8, L2): "Draw Numbers at Random Without Repeats" · topics: design, hashing, random · patterns: lazy-shuffle, swap-with-last, seeded-random
- league-fitness-check-pick (S8, L2): "Insert, Delete and Get Random in O(1)" · topics: design, hashing, arrays · patterns: array-plus-index-map, swap-with-last, randomized-set
- k-closest-stalls (S4, L2): "K Closest Positions to a Point" · topics: binary-search, arrays · patterns: k-closest-elements, binary-search-window-start
- flattened-grid-search (S4, L2): "Search a Grid Sorted Row by Row" · topics: binary-search, matrices · patterns: grid-as-sorted-list, index-to-row-column
- rotated-shelf-search (S4, L2): "Search in a Rotated Sorted Array" · topics: binary-search, arrays · patterns: rotated-sorted-array, find-the-pivot
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Fisher-Yates shuffle likhna aur 'random sort' kyun galat hai, batana
- Reservoir sampling se stream me se k random chunna
- Weighted random pick prefix sum + binary search se karna
- Ek uniform generator se doosra banana (rejection sampling)
- String me rakhe bade numbers ko jodna aur guna karna
- pow(x, n) aur integer sqrt overflow se bacha kar likhna
lesson: about 2,300 words of English and as many of Hinglish; 13 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori hai
 2. concept: Fisher-Yates aur random sort kyun galat
 3. concept: Reservoir sampling: stream se k random
 4. concept: Weighted pick: prefix + binary search
 5. concept: Rejection sampling
 6. concept: String me bade numbers: jod aur guna
 7. concept: pow(x, n) aur integer sqrt overflow bacha kar
 8. example: Hal kiye udaharan (C++ aur Java)
 9. concept: Dry run: kadam-kadam (visual)
10. note: C++ aur Java: kya alag hai
11. misconception: Aam galtiyan aur galat-fehmiyan
12. interview: Interview aur contest me kaise aata hai
13. summary: Saar aur revision card
C++ notes (Hinglish): `mt19937` + `uniform_int_distribution`, `rand()` nahi; `shuffle(v.begin(), v.end(), rng)`; integer sqrt me `(long long)m * m`.
Java notes (Hinglish): `java.util.Random` / `ThreadLocalRandom`; `Collections.shuffle`; pow me `long` aur `Math.multiplyExact`; bade number StringBuilder + carry se.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S8/randomized-and-math-for-interviews/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `design-ordered-and-composite-structures`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S8 · design-ordered-and-composite-structures
stage: S8, Interview mastery: design rounds, pattern pehchaan, OA aur mocks (job raasta)
stage target: SDE-1 / new grad: FAANG/MAANG aur top startups ke coding rounds: OA + phone screen + onsite (45 min me 2 medium ya 1 medium + 1 hard) + design-DS aur machine coding
module: s8-design-ds (module 2 of 5 in S8); curriculum title: Data structure design round
placement.module (English, use exactly): The data structure design round
chapter: design-ordered-and-composite-structures (chapter 6 of 7 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Composite designs: leaderboard, booking, autocomplete, max-stack, O(1) counter, file system
position base: 500 (the lesson at position 500; its problems at 501-508, easiest first)
problems: 8 = L2 5 (medium) · L3 3 (hard)
problem positions by level: L2 at 501-505 · L3 at 506-508
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): - (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: no
prerequisites (chapter slugs): design-lru-cache, ordered-sets-and-maps, trie-basics, priority-queue-patterns
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- live-scores-that-go-stale (S8, L3): "Design an LRU Cache with Expiry Time" · topics: design, hashing, linked-list · patterns: hash-map-plus-list, doubly-linked-list, expiry-queue
- hospital-desk-and-cupboard-files (S8, L2): "Design a Two-Level LRU Store" · topics: design, hashing, linked-list · patterns: hash-map-plus-list, doubly-linked-list, two-level-store
- billing-machine-price-memory (S8, L2): "Design an LRU Cache with Item Sizes" · topics: design, hashing, linked-list · patterns: hash-map-plus-list, doubly-linked-list, amortized-eviction
- k-nearest-after-updates (S3, L2): "K Nearest Values in a Changing Set" · topics: ordered-set, two-pointers · patterns: walk-outward-from-lower-bound, two-neighbour-check
- merge-bookings-online (S3, L2): "Busy Blocks and Seconds After Each Booking" · topics: ordered-map, intervals · patterns: merge-intervals-online, erase-while-iterating
- best-ticket-for-each (S3, L2): "Give Each Family the Costliest Room That Works" · topics: ordered-set, sorting, greedy · patterns: offline-sweep, floor-query
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Score update ke saath leaderboard (hash + ordered set ya lazy heap) design karna
- Interval booking aur range tracking ordered map ke floor/ceiling se karna
- Autocomplete ke liye trie ke har node par top-k rakhna
- popMax wala max-stack aur sab O(1) wala inc/dec/getMax/getMin counter banana
- In-memory file system (path trie), O(1) board win check aur browser history (do stacks) design karna
lesson: about 2,500 words of English and as many of Hinglish; 15 sections; 3 worked examples (each a whole program in C++ and in Java); 7 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori hai
 2. concept: Leaderboard: score update + top-k
 3. concept: Interval booking: ordered map ka floor/ceiling
 4. concept: Autocomplete: trie + har node par top-k
 5. concept: Max-stack with popMax: do structures + lazy deletion
 6. concept: inc/dec/getMax/getMin sab O(1): buckets ki doubly list
 7. concept: In-memory file system: path trie
 8. concept: Board game me O(1) jeet check
 9. concept: Browser history: do stacks
10. example: Hal kiye udaharan (C++ aur Java)
11. concept: Dry run: kadam-kadam (visual)
12. note: C++ aur Java: kya alag hai
13. misconception: Aam galtiyan aur galat-fehmiyan
14. interview: Interview me kaise poocha jaata hai
15. summary: Saar aur revision card
C++ notes (Hinglish): `set<pair<int,int>>` leaderboard ke liye (score, id); `map::upper_bound` booking; lazy deletion ke liye count map.
Java notes (Hinglish): `TreeSet<int[]>` comparator ke saath ya `TreeMap<Integer, TreeSet<Integer>>`; `floorEntry/ceilingEntry` null check; lazy deletion HashMap counts se.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S8/design-ordered-and-composite-structures/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `design-from-scratch`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S8 · design-from-scratch
stage: S8, Interview mastery: design rounds, pattern pehchaan, OA aur mocks (job raasta)
stage target: SDE-1 / new grad: FAANG/MAANG aur top startups ke coding rounds: OA + phone screen + onsite (45 min me 2 medium ya 1 medium + 1 hard) + design-DS aur machine coding
module: s8-design-ds (module 2 of 5 in S8); curriculum title: Data structure design round
placement.module (English, use exactly): The data structure design round
chapter: design-from-scratch (chapter 7 of 7 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Khud banao: HashMap, circular buffer, API contract
position base: 600 (the lesson at position 600; its problems at 601-606, easiest first)
problems: 6 = L2 5 (medium) · L3 1 (hard)
problem positions by level: L2 at 601-605 · L3 at 606
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): - (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: no
prerequisites (chapter slugs): design-randomized-and-counters, hashing-pitfalls, design-ordered-and-composite-structures
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- league-fan-raffle-tickets (S8, L3): "Insert, Delete and Get Random with Duplicates" · topics: design, hashing, arrays · patterns: array-plus-index-map, swap-with-last, duplicates, randomized-collection
- workout-cards-no-repeat (S8, L2): "Draw Numbers at Random Without Repeats" · topics: design, hashing, random · patterns: lazy-shuffle, swap-with-last, seeded-random
- league-fitness-check-pick (S8, L2): "Insert, Delete and Get Random in O(1)" · topics: design, hashing, arrays · patterns: array-plus-index-map, swap-with-last, randomized-set
- duplicate-segments-count (S4, L2): "Count Pairs of Identical Line Segments" · topics: hashing, hash-maps · patterns: composite-key, normalised-form, count-pairs
- window-distinct-anti-hash (S4, L2): "Count Distinct Numbers in Every Window" · topics: hashing, hash-maps, sliding-window · patterns: window-count-map, anti-hash
- pair-sum-count-anti-hash (S4, L2): "Count Pairs with Sum K, Safe from Hash Attacks" · topics: hashing, hash-maps · patterns: pair-counting, complement-lookup, anti-hash
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Chaining wala HashMap (put/get/remove, resize) khud likhe
- Circular buffer aur deque design kare
- API design: naam, edge cases, complexity contract bataye
- Design round me requirements poochhna seekhe
lesson: about 2,350 words of English and as many of Hinglish; 13 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori: kahan kaam aata hai
 2. concept: Design round kaisa hota hai
 3. concept: Apna HashMap: buckets, resize
 4. concept: Java HashMap andar se: buckets, 0.75, treeify at 8
 5. concept: Circular buffer
 6. concept: API ka contract
 7. concept: Test cases khud likhna
 8. example: Hal kiye udaharan (C++ aur Java)
 9. concept: Dry run: kadam-kadam (visual)
10. note: C++ aur Java: kya alag hai
11. misconception: Aam galtiyan aur galat-fehmiyan
12. interview: Interview me kaise poocha jaata hai
13. summary: Saar aur revision card
C++ notes (Hinglish): `vector<list<pair<int,int>>> buckets`; negative key par `%` ka dhyaan.
Java notes (Hinglish): `LinkedList<int[]>[] buckets`; `hashCode()` negative ho sakta hai: `Math.floorMod`; 0.75 par resize.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S8/design-from-scratch/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

### S8 module 3: Pattern recognition, the hard set and the OA (`s8-patterns`)

#### `pattern-recognition-playbook`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S8 · pattern-recognition-playbook
stage: S8, Interview mastery: design rounds, pattern pehchaan, OA aur mocks (job raasta)
stage target: SDE-1 / new grad: FAANG/MAANG aur top startups ke coding rounds: OA + phone screen + onsite (45 min me 2 medium ya 1 medium + 1 hard) + design-DS aur machine coding
module: s8-patterns (module 3 of 5 in S8); curriculum title: Pattern pehchaan, hard set aur OA
placement.module (English, use exactly): Pattern recognition, the hard set and the OA
chapter: pattern-recognition-playbook (chapter 1 of 3 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Pattern pehchaan: sawaal dekh kar sahi auzaar
position base: 0 (the lesson at position 0; its problems at 1-18, easiest first)
problems: 18 = L2 14 (medium) · L3 4 (hard)
problem positions by level: L2 at 1-14 · L3 at 15-18
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1300-1800 (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: yes
prerequisites (chapter slugs): clean-code-and-self-testing, ladder-1400-1600
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- library-packed-shelf-code-kth (S8, L2): "K-th Letter of a Nested Repeat Code" · topics: stacks, strings, implementation · patterns: nested-expression-lengths, descend-by-size
- hospital-beds-lowest-free (S8, L2): "Assign the Lowest Free Bed with a Waiting Line" · topics: heaps, queues, simulation · patterns: min-heap-of-free-slots, lazy-deletion
- xray-room-free-time (S8, L2): "Total and Longest Free Time Between Bookings" · topics: sorting, intervals, implementation · patterns: sort-and-sweep, interval-gaps
- one-road-to-close-break-loops (S6, L3): "All Single Roads Whose Closure Removes Every Loop" · topics: graphs, cycles, topological-sort · patterns: find-one-cycle, try-each-cycle-edge, cycle-detection
- relay-scrambler-strongest-stretch (S6, L3): "Strongest Short Signal Stretch Above Each Tower" · topics: trie, bit-manipulation, trees, dfs · patterns: binary-trie, path-xor-prefix, sliding-window-on-root-path, iterative-dfs
- round-trips-cheapest-within-stay-window (S6, L3): "K Cheapest Round Trips Within a Stay Window" · topics: heap, priority-queue, sparse-table · patterns: k-smallest-by-splitting, range-minimum, max-heap-over-intervals
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Constraint, input ki shakal aur 'kya poocha' se pattern ka andaaza lagaye
- 20 core patterns ke clues yaad rakhe
- Mixed set me bina label ke sahi pattern chune
- Do patterns ka milan (binary search + greedy, heap + hash) pehchaane
lesson: about 2,500 words of English and as many of Hinglish; 12 sections; 4 worked examples (each a whole program in C++ and in Java); 10 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori: kahan kaam aata hai
 2. concept: Topic label ke bina sawaal
 3. concept: Clues: sorted, subarray, k-th, shortest, ways, intervals
 4. concept: Pattern map (printable)
 5. concept: Milan wale sawaal
 6. concept: Galat pattern se wapas kaise aayein
 7. example: Hal kiye udaharan (C++ aur Java)
 8. concept: Dry run: kadam-kadam (visual)
 9. note: C++ aur Java: kya alag hai
10. misconception: Aam galtiyan aur galat-fehmiyan
11. interview: Interview aur contest me kaise aata hai
12. summary: Saar aur revision card
C++ notes (Hinglish): Har pattern ka chhota STL snippet (cheat sheet).
Java notes (Hinglish): Har pattern ka Collections snippet; Java ke lambe code ki speed practice.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S8/pattern-recognition-playbook/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `hard-interview-set`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S8 · hard-interview-set
stage: S8, Interview mastery: design rounds, pattern pehchaan, OA aur mocks (job raasta)
stage target: SDE-1 / new grad: FAANG/MAANG aur top startups ke coding rounds: OA + phone screen + onsite (45 min me 2 medium ya 1 medium + 1 hard) + design-DS aur machine coding
module: s8-patterns (module 3 of 5 in S8); curriculum title: Pattern pehchaan, hard set aur OA
placement.module (English, use exactly): Pattern recognition, the hard set and the OA
chapter: hard-interview-set (chapter 2 of 3 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Hard interview set: 45 minute me hard
position base: 100 (the lesson at position 100; its problems at 101-120, easiest first)
problems: 20 = L3 20 (hard)
problem positions by level: L3 at 101-120
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1800-2200 (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: yes
prerequisites (chapter slugs): pattern-recognition-playbook
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- screen-ads-limited-bookings (S8, L3): "Best Earnings from at Most K Ad Bookings" · topics: dynamic-programming, binary-search, sorting · patterns: weighted-interval-dp, binary-search-previous, limited-picks
- update-parts-need-some-sources (S8, L3): "Finish Time When Each Part Needs K Sources" · topics: graphs, heap, shortest-path · patterns: dijkstra-like, k-th-smallest-arrival, event-order
- parcel-trips-quarrelling-boxes (S8, L3): "Fewest Trips with Weight Limit and Bad Pairs" · topics: dynamic-programming, bit-manipulation · patterns: subset-dp, enumerate-submasks, precompute-valid-groups
- library-packed-shelf-code-kth (S8, L2): "K-th Letter of a Nested Repeat Code" · topics: stacks, strings, implementation · patterns: nested-expression-lengths, descend-by-size
- hospital-beds-lowest-free (S8, L2): "Assign the Lowest Free Bed with a Waiting Line" · topics: heaps, queues, simulation · patterns: min-heap-of-free-slots, lazy-deletion
- xray-room-free-time (S8, L2): "Total and Longest Free Time Between Bookings" · topics: sorting, intervals, implementation · patterns: sort-and-sweep, interval-gaps
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Hard sawaal ko chhote sub-problems me tode
- Pehle chalta hua brute/medium hal, phir sudhaar ki strategy rakhe
- Time box (10-15-15-5 minute) ka palan kare
- Mushkil cases me bhi saaf code likhe
lesson: about 1,700 words of English and as many of Hinglish; 13 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori: kahan kaam aata hai
 2. concept: Hard ka matlab: do idea ek saath
 3. concept: Tod kar socho
 4. concept: Time boxing
 5. concept: Partial credit: brute ko bolna
 6. concept: Hard pattern families
 7. concept: Hard families: Euler path, critical edges (bridges), rolling hash/prefix function, BIT se ginti, minimax DP, partition BS
 8. example: Hal kiye udaharan (C++ aur Java)
 9. concept: Dry run: kadam-kadam (visual)
10. note: C++ aur Java: kya alag hai
11. misconception: Aam galtiyan aur galat-fehmiyan
12. interview: Interview aur contest me kaise aata hai
13. summary: Saar aur revision card
C++ notes (Hinglish): Hard me STL ka sahi use (multiset, custom priority_queue) samay bachata hai.
Java notes (Hinglish): TreeMap/PriorityQueue/Deque combos; lambe code ke liye pehle helper signatures.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S8/hard-interview-set/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `online-assessment-strategy`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S8 · online-assessment-strategy
stage: S8, Interview mastery: design rounds, pattern pehchaan, OA aur mocks (job raasta)
stage target: SDE-1 / new grad: FAANG/MAANG aur top startups ke coding rounds: OA + phone screen + onsite (45 min me 2 medium ya 1 medium + 1 hard) + design-DS aur machine coding
module: s8-patterns (module 3 of 5 in S8); curriculum title: Pattern pehchaan, hard set aur OA
placement.module (English, use exactly): Pattern recognition, the hard set and the OA
chapter: online-assessment-strategy (chapter 3 of 3 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Online assessment (OA): 90 minute, 2-3 sawaal, partial score
position base: 200 (the lesson at position 200; its problems at 201-210, easiest first)
problems: 10 = L2 6 (medium) · L3 4 (hard)
problem positions by level: L2 at 201-206 · L3 at 207-210
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1200-1800 (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: no
prerequisites (chapter slugs): pattern-recognition-playbook, fast-io-and-template
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- screen-ads-limited-bookings (S8, L3): "Best Earnings from at Most K Ad Bookings" · topics: dynamic-programming, binary-search, sorting · patterns: weighted-interval-dp, binary-search-previous, limited-picks
- update-parts-need-some-sources (S8, L3): "Finish Time When Each Part Needs K Sources" · topics: graphs, heap, shortest-path · patterns: dijkstra-like, k-th-smallest-arrival, event-order
- parcel-trips-quarrelling-boxes (S8, L3): "Fewest Trips with Weight Limit and Bad Pairs" · topics: dynamic-programming, bit-manipulation · patterns: subset-dp, enumerate-submasks, precompute-valid-groups
- many-cases-template (S3, L2): "Total Distance Between All Same-Value Pairs" · topics: arrays, counting, math · patterns: multi-test-template, per-case-reset, prefix-count-and-sum
- command-lines-reader (S3, L2): "Process Customer Commands with Blank Lines" · topics: implementation, strings, hashing · patterns: line-by-line-input, running-aggregate, command-dispatch
- big-table-output (S3, L1): "Print a Large Multiplication Price Table" · topics: implementation, math · patterns: table-output
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- OA ka format aur scoring (hidden tests, partial) samjhe
- Sawaal chunne ka kram aur time plan banaye
- Partial score ke liye pehle brute submit kare
- I/O style aur language version ki taiyaari kare
lesson: about 2,150 words of English and as many of Hinglish; 11 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: no
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori: kahan kaam aata hai
 2. concept: OA kaisa hota hai
 3. concept: Pehle 10 minute: teeno padho
 4. concept: Partial score strategy
 5. concept: Function-style vs stdin-style
 6. concept: OA ke non-coding hisse: CS MCQ aur aptitude
 7. example: Hal kiye udaharan
 8. note: C++ aur Java: kya alag hai
 9. misconception: Aam galtiyan aur galat-fehmiyan
10. interview: Interview me kaise poocha jaata hai
11. summary: Saar aur revision card
C++ notes (Hinglish): Function-style platform par global state reset karo (ek process me kai test).
Java notes (Hinglish): `static` variables tests ke beech reset nahi hote; chhote input par `Scanner` theek.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S8/online-assessment-strategy/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

### S8 module 4: Language rounds and machine coding (`s8-language-rounds`)

#### `cpp-interview-deep-dive`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S8 · cpp-interview-deep-dive
stage: S8, Interview mastery: design rounds, pattern pehchaan, OA aur mocks (job raasta)
stage target: SDE-1 / new grad: FAANG/MAANG aur top startups ke coding rounds: OA + phone screen + onsite (45 min me 2 medium ya 1 medium + 1 hard) + design-DS aur machine coding
module: s8-language-rounds (module 4 of 5 in S8); curriculum title: Bhasha ke rounds aur machine coding
placement.module (English, use exactly): Language rounds and machine coding
chapter: cpp-interview-deep-dive (chapter 1 of 6 in this module)
chapter title in the curriculum (Hinglish; write your own English title): C++ interview gehrai: RAII, smart pointers, move, virtual, STL internals
position base: 0 (the lesson at position 0; its problems at none, easiest first)
problems: none (this chapter's practice is its quiz; no dsa-problem items)
rating band (the problems' "rating" field): - (spread evenly; the lower levels in the lower half)
asked in interviews: medium · ICPC: no
prerequisites (chapter slugs): generics-templates-and-boxing, pointers-and-references
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- primitive-memory-sum (S3, L1): "Sum of Mirrored Products Under a Memory Limit" · topics: arrays, math · patterns: two-pointers, generated-input
- top-frequency-value (S3, L1): "Most Frequent Value, Smallest on a Tie" · topics: sorting, counting · patterns: sort-then-scan, runs
- two-type-stacks (S3, L1): "Two Separate Stacks for Numbers and Words" · topics: stack, generics · patterns: simulation, generic-container
- reverse-first-k-batters (S5, L1): "Reverse the First K Nodes of a Linked List" · topics: pointers, linked-list · patterns: node-chain, array-pool, pointer-basics
- arrow-script-runner (S5, L1): "Run a Script of Pointer Assignments" · topics: pointers, linked-list · patterns: aliasing, references, pointer-basics, array-pool, null-checks
- merge-milk-routes (S5, L1): "Merge Two Sorted Linked Lists" · topics: pointers, linked-list · patterns: node-chain, array-pool, references
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- RAII aur smart pointers (unique, shared, weak) samjhaye
- Copy vs move aur rule of 3/5/0 bataye
- Virtual functions, vtable aur object slicing samjhaye
- vector, map, unordered_map ke internals aur iterator invalidation bataye
- const, static, inline, templates ke aam sawaalon ka jawab de
- mcq@1 ke 20 output-predict sawaal (DSA ginti se bahar) 70%+ sahi karna
lesson: about 2,400 words of English and as many of Hinglish; 12 sections; 3 worked examples (each a whole program in C++ and in Java); 10 quiz questions; dry-run slides: no
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori: kahan kaam aata hai
 2. concept: RAII
 3. concept: Smart pointers
 4. concept: Copy, move aur rule of 5
 5. concept: Virtual, vtable aur slicing
 6. concept: STL internals
 7. concept: Undefined behaviour ke aam roop
 8. example: Hal kiye udaharan
 9. note: C++ aur Java: kya alag hai
10. misconception: Aam galtiyan aur galat-fehmiyan
11. interview: Interview me kaise poocha jaata hai
12. summary: Saar aur revision card
C++ notes (Hinglish): Ye poora chapter C++ ka hai; C++ role ke liye zaroori.
Java notes (Hinglish): Java learner ke liye optional; mapping: RAII ↔ try-with-resources, smart pointer ↔ GC references.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S8/cpp-interview-deep-dive/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `java-interview-deep-dive`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S8 · java-interview-deep-dive
stage: S8, Interview mastery: design rounds, pattern pehchaan, OA aur mocks (job raasta)
stage target: SDE-1 / new grad: FAANG/MAANG aur top startups ke coding rounds: OA + phone screen + onsite (45 min me 2 medium ya 1 medium + 1 hard) + design-DS aur machine coding
module: s8-language-rounds (module 4 of 5 in S8); curriculum title: Bhasha ke rounds aur machine coding
placement.module (English, use exactly): Language rounds and machine coding
chapter: java-interview-deep-dive (chapter 2 of 6 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Java interview gehrai: JVM, GC, equals/hashCode, Collections internals, streams
position base: 100 (the lesson at position 100; its problems at none, easiest first)
problems: none (this chapter's practice is its quiz; no dsa-problem items)
rating band (the problems' "rating" field): - (spread evenly; the lower levels in the lower half)
asked in interviews: medium · ICPC: no
prerequisites (chapter slugs): generics-templates-and-boxing, hashing-pitfalls
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- primitive-memory-sum (S3, L1): "Sum of Mirrored Products Under a Memory Limit" · topics: arrays, math · patterns: two-pointers, generated-input
- top-frequency-value (S3, L1): "Most Frequent Value, Smallest on a Tie" · topics: sorting, counting · patterns: sort-then-scan, runs
- two-type-stacks (S3, L1): "Two Separate Stacks for Numbers and Words" · topics: stack, generics · patterns: simulation, generic-container
- duplicate-segments-count (S4, L2): "Count Pairs of Identical Line Segments" · topics: hashing, hash-maps · patterns: composite-key, normalised-form, count-pairs
- window-distinct-anti-hash (S4, L2): "Count Distinct Numbers in Every Window" · topics: hashing, hash-maps, sliding-window · patterns: window-count-map, anti-hash
- pair-sum-count-anti-hash (S4, L2): "Count Pairs with Sum K, Safe from Hash Attacks" · topics: hashing, hash-maps · patterns: pair-counting, complement-lookup, anti-hash
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- JVM memory (heap, stack, metaspace) aur GC ka idea samjhaye
- equals/hashCode contract aur todne ka nateeja bataye
- HashMap, ArrayList, TreeMap, ConcurrentHashMap ke internals samjhaye
- String immutability, pool, StringBuilder vs StringBuffer bataye
- Streams, Optional, records aur exceptions ke aam sawaalon ka jawab de
- mcq@1 ke 20 output-predict sawaal (DSA ginti se bahar) 70%+ sahi karna
lesson: about 2,500 words of English and as many of Hinglish; 14 sections; 3 worked examples (each a whole program in C++ and in Java); 10 quiz questions; dry-run slides: no
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori: kahan kaam aata hai
 2. concept: JVM aur memory
 3. concept: Garbage collection
 4. concept: equals/hashCode
 5. concept: Collections internals
 6. concept: HashMap internals: buckets, 0.75, treeify at 8
 7. concept: Strings
 8. concept: Streams, Optional, records
 9. concept: Exceptions: checked vs unchecked
10. example: Hal kiye udaharan
11. note: C++ aur Java: kya alag hai
12. misconception: Aam galtiyan aur galat-fehmiyan
13. interview: Interview me kaise poocha jaata hai
14. summary: Saar aur revision card
C++ notes (Hinglish): C++ learner ke liye optional; mapping: GC ↔ RAII, HashMap ↔ unordered_map.
Java notes (Hinglish): Ye poora chapter Java ka hai; Java backend role ke liye zaroori.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S8/java-interview-deep-dive/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `java-for-cpp-learners`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S8 · java-for-cpp-learners
stage: S8, Interview mastery: design rounds, pattern pehchaan, OA aur mocks (job raasta)
stage target: SDE-1 / new grad: FAANG/MAANG aur top startups ke coding rounds: OA + phone screen + onsite (45 min me 2 medium ya 1 medium + 1 hard) + design-DS aur machine coding
module: s8-language-rounds (module 4 of 5 in S8); curriculum title: Bhasha ke rounds aur machine coding
placement.module (English, use exactly): Language rounds and machine coding
chapter: java-for-cpp-learners (chapter 3 of 6 in this module)
chapter title in the curriculum (Hinglish; write your own English title): (Optional) C++ wale ke liye Java: Collections ka nakshaa aur interview jitna Java
position base: 200 (the lesson at position 200; its problems at none, easiest first)
problems: none (this chapter's practice is its quiz; no dsa-problem items)
rating band (the problems' "rating" field): - (spread evenly; the lower levels in the lower half)
asked in interviews: medium · ICPC: no
prerequisites (chapter slugs): generics-templates-and-boxing, containers-overview
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- primitive-memory-sum (S3, L1): "Sum of Mirrored Products Under a Memory Limit" · topics: arrays, math · patterns: two-pointers, generated-input
- top-frequency-value (S3, L1): "Most Frequent Value, Smallest on a Tie" · topics: sorting, counting · patterns: sort-then-scan, runs
- two-type-stacks (S3, L1): "Two Separate Stacks for Numbers and Words" · topics: stack, generics · patterns: simulation, generic-container
- choose-the-container (S3, L1): "A Waiting Line with Both Ends and Lookup" · topics: deque, arrays · patterns: simulation, container-choice
- three-key-ranking (S3, L1): "Rank Teams by Solved, Penalty and Name" · topics: sorting, tuples · patterns: multi-key-sort
- erase-while-walking (S3, L1): "Erase Divisible Cards Then Double the Even Ones" · topics: arrays, iterators · patterns: filter-in-place, two-pointers
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- STL ↔ Collections ka nakshaa (vector/ArrayList, set/TreeSet, map/TreeMap, unordered_map/HashMap, PQ) yaad rakhna
- Java ka class/method dhaancha, static aur records interview speed se likhna
- Java ke jaal (Integer ==, boxing, PQ min default, Arrays.sort(int[])) pehchaanna
- 8 pehle ke L1-L2 sawaal (S3-S7 se, wahi sawaal placement se) Java me dobara hal karna
lesson: about 1,800 words of English and as many of Hinglish; 10 sections; 3 worked examples (each a whole program in C++ and in Java); 8 quiz questions; dry-run slides: no
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori hai
 2. concept: STL ↔ Collections ka nakshaa
 3. concept: Java ka dhaancha: class, static, record
 4. concept: Java ke jaal jo C++ wale bhoolte hain
 5. interview: Interview me Java: kitna boilerplate
 6. example: Hal kiye udaharan (C++ aur Java)
 7. note: C++ aur Java: kya alag hai
 8. misconception: Aam galtiyan aur galat-fehmiyan
 9. interview: Interview me kaise poocha jaata hai
10. summary: Saar aur revision card
C++ notes (Hinglish): Tulna ke liye: C++ me jo free hai (value types, operator<) wo Java me kya maangta hai (Comparable, boxing).
Java notes (Hinglish): Ye chapter Java ka hai: FastReader, PrintWriter, ArrayDeque, TreeMap, records.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S8/java-for-cpp-learners/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `concurrency-basics`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S8 · concurrency-basics
stage: S8, Interview mastery: design rounds, pattern pehchaan, OA aur mocks (job raasta)
stage target: SDE-1 / new grad: FAANG/MAANG aur top startups ke coding rounds: OA + phone screen + onsite (45 min me 2 medium ya 1 medium + 1 hard) + design-DS aur machine coding
module: s8-language-rounds (module 4 of 5 in S8); curriculum title: Bhasha ke rounds aur machine coding
placement.module (English, use exactly): Language rounds and machine coding
chapter: concurrency-basics (chapter 4 of 6 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Concurrency basics: threads, locks, producer-consumer (interview level)
position base: 300 (the lesson at position 300; its problems at none, easiest first)
problems: none (this chapter's practice is its quiz; no dsa-problem items)
rating band (the problems' "rating" field): - (spread evenly; the lower levels in the lower half)
asked in interviews: medium · ICPC: no
prerequisites (chapter slugs): classes-and-objects-for-dsa, queue-deque-applications
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- duplicate-point-pairs (S3, L1): "Count Pairs of Reports at the Same Spot" · topics: sorting, counting, custom-types · patterns: sort-then-group, count-runs
- node-chain-follow (S3, L1): "Follow a Chain of Cards to the End" · topics: arrays, custom-types, simulation · patterns: index-links, iterative-walk
- clock-time-sort (S3, L1): "Sort Clock Times and Print Them as HH:MM:SS" · topics: sorting, strings, custom-types · patterns: parse-once, normalise-key
- washing-machine-turns (S5, L2): "Finish Times Under Round-Robin Turns" · topics: queue · patterns: round-robin, simulation
- carrom-turn-queue (S5, L2): "Round-Robin Turns with Players Leaving" · topics: queue · patterns: round-robin, amortized-analysis, simulation
- mess-line-about-turn (S5, L2): "Deque with Reverse and Index Queries" · topics: deque, queue · patterns: deque, circular-buffer
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Thread, race condition aur mutex/lock ka matlab samjhaye
- Deadlock ki 4 shartein aur dining philosophers se bachaav bataye
- Bounded blocking queue (producer-consumer) aur threads ko tay kram me chalana (semaphore) design kare
- Read-write lock, thread pool aur atomic counter kab, ye bataye
- Hands-on (C++ aur Java) aur mcq@1 ke 20 interleaving sawaal (DSA ginti se bahar) kare
lesson: about 2,400 words of English and as many of Hinglish; 14 sections; 3 worked examples (each a whole program in C++ and in Java); 10 quiz questions; dry-run slides: no
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori: kahan kaam aata hai
 2. concept: Ek saath kaam: thread
 3. concept: Race condition aur atomic counter
 4. concept: Mutex aur lock
 5. concept: Condition variable / wait-notify: bounded blocking queue
 6. concept: Threads ko tay kram me chalana: semaphores
 7. concept: Read-write lock aur thread pool
 8. concept: Deadlock aur dining philosophers
 9. concept: Thread-safe collections
10. example: Hal kiye udaharan
11. note: C++ aur Java: kya alag hai
12. misconception: Aam galtiyan aur galat-fehmiyan
13. interview: Interview me kaise poocha jaata hai
14. summary: Saar aur revision card
C++ notes (Hinglish): `std::thread`, `std::mutex`, `lock_guard`, `condition_variable`, `atomic`.
Java notes (Hinglish): `synchronized`, `ReentrantLock`, `wait`/`notify`, `ExecutorService`, `ConcurrentHashMap`, `AtomicInteger`, `volatile`.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S8/concurrency-basics/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `oop-pillars-and-design-principles`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S8 · oop-pillars-and-design-principles
stage: S8, Interview mastery: design rounds, pattern pehchaan, OA aur mocks (job raasta)
stage target: SDE-1 / new grad: FAANG/MAANG aur top startups ke coding rounds: OA + phone screen + onsite (45 min me 2 medium ya 1 medium + 1 hard) + design-DS aur machine coding
module: s8-language-rounds (module 4 of 5 in S8); curriculum title: Bhasha ke rounds aur machine coding
placement.module (English, use exactly): Language rounds and machine coding
chapter: oop-pillars-and-design-principles (chapter 5 of 6 in this module)
chapter title in the curriculum (Hinglish; write your own English title): OOP ke chaar stambh aur design principles: SOLID, strategy, factory, observer
position base: 400 (the lesson at position 400; its problems at none, easiest first)
problems: none (this chapter's practice is its quiz; no dsa-problem items)
rating band (the problems' "rating" field): - (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: no
prerequisites (chapter slugs): classes-and-objects-for-dsa, design-from-scratch
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- duplicate-point-pairs (S3, L1): "Count Pairs of Reports at the Same Spot" · topics: sorting, counting, custom-types · patterns: sort-then-group, count-runs
- node-chain-follow (S3, L1): "Follow a Chain of Cards to the End" · topics: arrays, custom-types, simulation · patterns: index-links, iterative-walk
- clock-time-sort (S3, L1): "Sort Clock Times and Print Them as HH:MM:SS" · topics: sorting, strings, custom-types · patterns: parse-once, normalise-key
- pharmacy-stock-register-with-trial-changes (S8, L3): "Design a Map with Nested Transactions" · topics: design, stack · patterns: undo-log, nested-transactions
- library-reading-points-bonus-for-all (S8, L2): "Design a Map with Add-to-All Bonus" · topics: design, hashing · patterns: lazy-offset, hash-map-design
- office-attendance-wipe-each-morning (S8, L2): "Design a Map That Can Be Cleared Instantly" · topics: design, hashing · patterns: lazy-reset, version-stamp
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Inheritance, polymorphism (virtual/@Override) aur abstraction (interface/abstract class) ko ek-ek udaharan se samjhana
- Composition vs inheritance ka faisla bolkar karna
- SOLID ke paanch niyam chhote code se pehchaanna
- Strategy, factory aur observer pattern ko machine coding me lagana
- Hands-on (C++ aur Java) aur ek LLD kata (system-design@1) pura karna
lesson: about 2,400 words of English and as many of Hinglish; 12 sections; 3 worked examples (each a whole program in C++ and in Java); 8 quiz questions; dry-run slides: no
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori hai
 2. concept: Inheritance aur polymorphism: virtual aur @Override
 3. concept: Abstraction: interface aur abstract class
 4. concept: Composition vs inheritance
 5. example: SOLID: paanch niyam, ek-ek udaharan
 6. concept: Design patterns: strategy, factory, observer
 7. concept: Extensible design kaise dikhe (machine coding ke liye)
 8. example: Hal kiye udaharan (C++ aur Java)
 9. note: C++ aur Java: kya alag hai
10. misconception: Aam galtiyan aur galat-fehmiyan
11. interview: Interview me kaise poocha jaata hai
12. summary: Saar aur revision card
C++ notes (Hinglish): `virtual` + `override`, virtual destructor zaroori; object slicing (base ko value se bhejna); pure virtual = interface.
Java notes (Hinglish): `interface` + `default` methods, `abstract class`; `@Override` likho; Java me multiple inheritance sirf interfaces se.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S8/oop-pillars-and-design-principles/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `machine-coding-round`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S8 · machine-coding-round
stage: S8, Interview mastery: design rounds, pattern pehchaan, OA aur mocks (job raasta)
stage target: SDE-1 / new grad: FAANG/MAANG aur top startups ke coding rounds: OA + phone screen + onsite (45 min me 2 medium ya 1 medium + 1 hard) + design-DS aur machine coding
module: s8-language-rounds (module 4 of 5 in S8); curriculum title: Bhasha ke rounds aur machine coding
placement.module (English, use exactly): Language rounds and machine coding
chapter: machine-coding-round (chapter 6 of 6 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Machine coding round (startups): 90 minute me chalta hua mini-system
position base: 500 (the lesson at position 500; its problems at none, easiest first)
problems: none (this chapter's practice is its quiz; no dsa-problem items)
rating band (the problems' "rating" field): - (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: no
prerequisites (chapter slugs): design-from-scratch, clean-code-and-self-testing, oop-pillars-and-design-principles
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- pharmacy-stock-register-with-trial-changes (S8, L3): "Design a Map with Nested Transactions" · topics: design, stack · patterns: undo-log, nested-transactions
- library-reading-points-bonus-for-all (S8, L2): "Design a Map with Add-to-All Bonus" · topics: design, hashing · patterns: lazy-offset, hash-map-design
- office-attendance-wipe-each-morning (S8, L2): "Design a Map That Can Be Cleared Instantly" · topics: design, hashing · patterns: lazy-reset, version-stamp
- library-packed-shelf-code-kth (S8, L2): "K-th Letter of a Nested Repeat Code" · topics: stacks, strings, implementation · patterns: nested-expression-lengths, descend-by-size
- hospital-beds-lowest-free (S8, L2): "Assign the Lowest Free Bed with a Waiting Line" · topics: heaps, queues, simulation · patterns: min-heap-of-free-slots, lazy-deletion
- xray-room-free-time (S8, L2): "Total and Longest Free Time Between Bookings" · topics: sorting, intervals, implementation · patterns: sort-and-sweep, interval-gaps
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Requirements se entities aur classes nikale
- 90 minute me extensible, test-driven code likhe
- In-memory store, commands aur validation sambhale
- Naye feature ki maang par design ka tikna dikhaye
- 6 LLD katas (system-design@1; DSA ginti se bahar) alag domains me: booking, wallet/ledger, rate-limited API, pluggable eviction wala cache, expense splitter, inventory
lesson: about 2,200 words of English and as many of Hinglish; 11 sections; 2 worked examples (each a whole program in C++ and in Java); 8 quiz questions; dry-run slides: no
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori: kahan kaam aata hai
 2. concept: Machine coding kya hai
 3. concept: Pehle 15 minute: requirements aur entities
 4. concept: Code ka dhaancha (models, services, driver)
 5. concept: Testing aur demo
 6. concept: Extension request
 7. example: Hal kiye udaharan
 8. note: C++ aur Java: kya alag hai
 9. misconception: Aam galtiyan aur galat-fehmiyan
10. interview: Interview me kaise poocha jaata hai
11. summary: Saar aur revision card
C++ notes (Hinglish): Classes + `unordered_map` store; ek hi file (runner ka niyam).
Java notes (Hinglish): Ek file me package-private classes (runner bundling); interfaces + HashMap store.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S8/machine-coding-round/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

### S8 module 5: Mocks and final preparation (`s8-mocks`)

#### `mock-interviews-phone-screen`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S8 · mock-interviews-phone-screen
stage: S8, Interview mastery: design rounds, pattern pehchaan, OA aur mocks (job raasta)
stage target: SDE-1 / new grad: FAANG/MAANG aur top startups ke coding rounds: OA + phone screen + onsite (45 min me 2 medium ya 1 medium + 1 hard) + design-DS aur machine coding
module: s8-mocks (module 5 of 5 in S8); curriculum title: Mocks aur aakhri taiyaari
placement.module (English, use exactly): Mocks and final preparation
chapter: mock-interviews-phone-screen (chapter 1 of 4 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Mock interviews: phone screen (6 mocks)
position base: 0 (the lesson at position 0; its problems at 1-12, easiest first)
problems: 12 = L2 12 (medium)
problem positions by level: L2 at 1-12
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1300-1700 (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: no
prerequisites (chapter slugs): pattern-recognition-playbook
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- screen-ads-limited-bookings (S8, L3): "Best Earnings from at Most K Ad Bookings" · topics: dynamic-programming, binary-search, sorting · patterns: weighted-interval-dp, binary-search-previous, limited-picks
- update-parts-need-some-sources (S8, L3): "Finish Time When Each Part Needs K Sources" · topics: graphs, heap, shortest-path · patterns: dijkstra-like, k-th-smallest-arrival, event-order
- parcel-trips-quarrelling-boxes (S8, L3): "Fewest Trips with Weight Limit and Bad Pairs" · topics: dynamic-programming, bit-manipulation · patterns: subset-dp, enumerate-submasks, precompute-valid-groups
- library-packed-shelf-code-kth (S8, L2): "K-th Letter of a Nested Repeat Code" · topics: stacks, strings, implementation · patterns: nested-expression-lengths, descend-by-size
- hospital-beds-lowest-free (S8, L2): "Assign the Lowest Free Bed with a Waiting Line" · topics: heaps, queues, simulation · patterns: min-heap-of-free-slots, lazy-deletion
- xray-room-free-time (S8, L2): "Total and Longest Free Time Between Bookings" · topics: sorting, intervals, implementation · patterns: sort-and-sweep, interval-gaps
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- 45 minute me 1-2 medium bolkar hal kare
- Rubric par apna score samjhe aur kamzori pehchaane
- AI/peer interviewer ke saath abhyaas kare
- Har mock ke baad galti diary update kare
lesson: about 1,700 words of English and as many of Hinglish; 12 sections; 2 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: no
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori: kahan kaam aata hai
 2. concept: Phone screen ka format
 3. concept: Mock kaise chalayein (AI / peer)
 4. concept: Rubric aur scoring
 5. concept: Feedback se plan
 6. concept: 6 mocks ka schedule
 7. concept: English me think-aloud: 20 kaam ke vaakya (dohraao)
 8. example: Hal kiye udaharan
 9. note: C++ aur Java: kya alag hai
10. misconception: Aam galtiyan aur galat-fehmiyan
11. interview: Interview me kaise poocha jaata hai
12. summary: Saar aur revision card
C++ notes (Hinglish): Bina autocomplete ke shared editor me likhne ka abhyaas.
Java notes (Hinglish): Bina IDE ke imports aur boilerplate yaad rakho (`java.util.*`).
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S8/mock-interviews-phone-screen/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `mock-interviews-onsite`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S8 · mock-interviews-onsite
stage: S8, Interview mastery: design rounds, pattern pehchaan, OA aur mocks (job raasta)
stage target: SDE-1 / new grad: FAANG/MAANG aur top startups ke coding rounds: OA + phone screen + onsite (45 min me 2 medium ya 1 medium + 1 hard) + design-DS aur machine coding
module: s8-mocks (module 5 of 5 in S8); curriculum title: Mocks aur aakhri taiyaari
placement.module (English, use exactly): Mocks and final preparation
chapter: mock-interviews-onsite (chapter 2 of 4 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Mock interviews: onsite loop (6 mocks, medium-hard)
position base: 100 (the lesson at position 100; its problems at 101-112, easiest first)
problems: 12 = L2 6 (medium) · L3 6 (hard)
problem positions by level: L2 at 101-106 · L3 at 107-112
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1600-2100 (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: no
prerequisites (chapter slugs): mock-interviews-phone-screen, hard-interview-set, design-from-scratch, design-ordered-and-composite-structures
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- sweet-shop-counters-fastest-free (S8, L2): "Simulate One Queue Served by Several Counters" · topics: heap, simulation · patterns: two-heaps, event-simulation
- split-app-folders-two-phones (S8, L2): "Move One Folder to Balance Two Phones" · topics: trees, dynamic-programming · patterns: subtree-sums, parent-array
- phone-startup-services-boot-time (S8, L2): "Boot Time of Services with Dependencies" · topics: graphs, topological-sort · patterns: topological-order, longest-path-dag, cycle-detection
- shop-cameras-floor-seen-twice (S8, L3): "Total Area Covered by Two or More Rectangles" · topics: segment-tree, intervals, geometry · patterns: sweep-line, segment-tree, coordinate-compression
- hospital-cable-cut-cut-off-pairs (S8, L3): "Most Ward-Lab Pairs Split by Cutting One Cable" · topics: graphs, trees · patterns: bridges, lowlink, subtree-counts
- quiz-app-coins-until-exit (S8, L3): "Most Coins on a Walk Ending at an Exit" · topics: graphs, dynamic-programming · patterns: strongly-connected-components, dag-longest-path
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Ek din me 3-4 round ki thakaan sambhale
- Medium + hard ke saath follow-ups ka jawab de
- Design-DS round me requirements se API tak pahunche
- Har round ke baad 5 minute ka self-review kare
lesson: about 1,700 words of English and as many of Hinglish; 12 sections; 2 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: no
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori: kahan kaam aata hai
 2. concept: Onsite loop ka dhaancha
 3. concept: Rounds ke beech recovery
 4. concept: Follow-ups ki taiyaari
 5. concept: Design-DS round
 6. concept: Final scorecard
 7. concept: English me think-aloud: 20 kaam ke vaakya (dohraao)
 8. example: Hal kiye udaharan
 9. note: C++ aur Java: kya alag hai
10. misconception: Aam galtiyan aur galat-fehmiyan
11. interview: Interview me kaise poocha jaata hai
12. summary: Saar aur revision card
C++ notes (Hinglish): Bade sawaal me helper structs aur lambdas se code chhota.
Java notes (Hinglish): Inner static classes aur records se code chhota.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S8/mock-interviews-onsite/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `hiring-process-and-behavioral`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S8 · hiring-process-and-behavioral
stage: S8, Interview mastery: design rounds, pattern pehchaan, OA aur mocks (job raasta)
stage target: SDE-1 / new grad: FAANG/MAANG aur top startups ke coding rounds: OA + phone screen + onsite (45 min me 2 medium ya 1 medium + 1 hard) + design-DS aur machine coding
module: s8-mocks (module 5 of 5 in S8); curriculum title: Mocks aur aakhri taiyaari
placement.module (English, use exactly): Mocks and final preparation
chapter: hiring-process-and-behavioral (chapter 3 of 4 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Hiring process, resume ka DSA hissa aur behavioral round
position base: 200 (the lesson at position 200; its problems at none, easiest first)
problems: none (this chapter's practice is its quiz; no dsa-problem items)
rating band (the problems' "rating" field): - (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: no
prerequisites (chapter slugs): coding-interview-process
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- doctor-leave-longest-empty-ward (S8, L2): "Longest Uncovered Time After Removing One Shift" · topics: sorting, intervals · patterns: sweep-line, exactly-one-owner
- shortest-run-of-repeat-apps (S8, L2): "Shortest Window with k Repeated Values" · topics: arrays, hashing, two-pointers · patterns: shrinking-window, frequency-count
- game-score-with-one-shield (S8, L2): "Best Streak Ending at Each Match with One Shield" · topics: arrays, dynamic-programming · patterns: running-best-state, streaming-dp
- ration-tins-with-one-pouch (S7, L3): "Bounded Knapsack with a Pouch Weight per Kind" · topics: dynamic-programming, queues · patterns: bounded-knapsack, monotonic-queue
- best-one-way-outing-from-each-camp (S7, L3): "Best One-Way Path Score from Every Tree Node" · topics: dynamic-programming, trees · patterns: rerooting, two-pass-tree-dp
- guest-list-fix-in-blocks (S7, L3): "Edit Distance with Block Insert and Delete Costs" · topics: dynamic-programming, strings · patterns: edit-distance, affine-gap-states
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Big tech, product startup aur service company ke rounds ka farq bataye (bina kisi company ke daave ke)
- STAR tareeke se 8 behavioral kahaniyan taiyaar kare
- Resume me DSA/CP achievements sach aur saaf likhe
- Offer, negotiation aur referral ki basic samajh rakhe
- SDE-1 aur SDE-2+ ke rounds ka farq jaanna aur har round ke liye sahi Parikshaa track (hld, lld, ood, os, dbms, cn, aptitude) chunna
lesson: about 2,150 words of English and as many of Hinglish; 12 sections; 2 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: no
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori: kahan kaam aata hai
 2. concept: Rounds ka nakshaa: OA, phone screen, onsite (aam roop, kisi company ka daava nahi)
 3. concept: Kaunsa round kaunsa track: HLD, LLD/OOD, OOPs, OS/DBMS/CN, aptitude
 4. concept: Behavioral: STAR tareeka
 5. concept: 8 kahaniyan jo har jagah kaam aayein
 6. concept: Resume me DSA/CP: sach aur saaf
 7. concept: Offer, negotiation aur referral
 8. example: Hal kiye udaharan
 9. note: C++ aur Java: kya alag hai
10. misconception: Aam galtiyan aur galat-fehmiyan
11. interview: Interview me kaise poocha jaata hai
12. summary: Saar aur revision card
C++ notes (Hinglish): C++ role: language round me kya aa sakta hai (cpp-interview-deep-dive se jodo).
Java notes (Hinglish): Java backend role: Collections + OOP + concurrency basics ka revision.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S8/hiring-process-and-behavioral/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `final-revision-plan`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S8 · final-revision-plan
stage: S8, Interview mastery: design rounds, pattern pehchaan, OA aur mocks (job raasta)
stage target: SDE-1 / new grad: FAANG/MAANG aur top startups ke coding rounds: OA + phone screen + onsite (45 min me 2 medium ya 1 medium + 1 hard) + design-DS aur machine coding
module: s8-mocks (module 5 of 5 in S8); curriculum title: Mocks aur aakhri taiyaari
placement.module (English, use exactly): Mocks and final preparation
chapter: final-revision-plan (chapter 4 of 4 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Aakhri 30 din ka plan aur galti-diary
position base: 300 (the lesson at position 300; its problems at 301-306, easiest first)
problems: 6 = L2 4 (medium) · L3 2 (hard)
problem positions by level: L2 at 301-304 · L3 at 305-306
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1400-1900 (spread evenly; the lower levels in the lower half)
asked in interviews: high · ICPC: no
prerequisites (chapter slugs): mock-interviews-onsite, hiring-process-and-behavioral
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- cinema-row-first-free-block (S8, L3): "Book the First Block of K Free Seats" · topics: segment-tree, design · patterns: segment-tree-longest-run, lazy-assign, descend-to-first-fit
- library-store-room-least-book-carrying (S8, L3): "Branch with the Cheapest Total Weekly Carrying" · topics: trees, dynamic-programming · patterns: rerooting, subtree-weights
- league-upsets-by-wide-margin (S8, L3): "Count Higher-Placed Teams Rated Much Lower" · topics: binary-indexed-tree, sorting · patterns: fenwick-tree, coordinate-compression, count-pairs-with-gap
- sweet-shop-counters-fastest-free (S8, L2): "Simulate One Queue Served by Several Counters" · topics: heap, simulation · patterns: two-heaps, event-simulation
- split-app-folders-two-phones (S8, L2): "Move One Folder to Balance Two Phones" · topics: trees, dynamic-programming · patterns: subtree-sums, parent-array
- phone-startup-services-boot-time (S8, L2): "Boot Time of Services with Dependencies" · topics: graphs, topological-sort · patterns: topological-order, longest-path-dag, cycle-detection
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Spaced revision ka calendar (1–3–7–21 din) banana
- Galti-diary se kamzor topics pehchaanna
- Company pattern ke liye sirf verified jaankari use karna
- Interview ke din ki checklist banana
lesson: about 1,600 words of English and as many of Hinglish; 10 sections; 2 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: no
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori hai
 2. concept: 30 din ka plan
 3. concept: Spaced revision
 4. concept: Galti-diary
 5. interview: Interview din
 6. example: Hal kiye udaharan
 7. note: C++ aur Java: kya alag hai
 8. misconception: Aam galtiyan aur galat-fehmiyan
 9. interview: Interview me kaise poocha jaata hai
10. summary: Saar aur revision card
C++ notes (Hinglish): Apni C++ cheat sheet: STL complexities.
Java notes (Hinglish): Apni Java cheat sheet: Collections complexities.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S8/final-revision-plan/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

## S9: CP 1: Pupil se Specialist (CF 1300-1600)

Target: CF 1300-1600 (Pupil → Specialist).

### S9 module 1: Contest craft (`s9-contest-craft`)

#### `cpp-for-java-learners`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S9 · cpp-for-java-learners
stage: S9, CP 1: Pupil se Specialist (CF 1300-1600)
stage target: CF 1300-1600 (Pupil → Specialist)
module: s9-contest-craft (module 1 of 5 in S9); curriculum title: Contest ka hunar
placement.module (English, use exactly): Contest craft
chapter: cpp-for-java-learners (chapter 1 of 7 in this module)
chapter title in the curriculum (Hinglish; write your own English title): (Optional) Java wale ke liye C++: STL ↔ Collections, bina pointer wala C++ aur template
position base: 0 (the lesson at position 0; its problems at none, easiest first)
problems: none (this chapter's practice is its quiz; no dsa-problem items)
rating band (the problems' "rating" field): - (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): dp-pattern-recognition, containers-overview
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- ration-tins-with-one-pouch (S7, L3): "Bounded Knapsack with a Pouch Weight per Kind" · topics: dynamic-programming, queues · patterns: bounded-knapsack, monotonic-queue
- best-one-way-outing-from-each-camp (S7, L3): "Best One-Way Path Score from Every Tree Node" · topics: dynamic-programming, trees · patterns: rerooting, two-pass-tree-dp
- guest-list-fix-in-blocks (S7, L3): "Edit Distance with Block Insert and Delete Costs" · topics: dynamic-programming, strings · patterns: edit-distance, affine-gap-states
- choose-the-container (S3, L1): "A Waiting Line with Both Ends and Lookup" · topics: deque, arrays · patterns: simulation, container-choice
- three-key-ranking (S3, L1): "Rank Teams by Solved, Penalty and Name" · topics: sorting, tuples · patterns: multi-key-sort
- erase-while-walking (S3, L1): "Erase Divisible Cards Then Double the Even Ones" · topics: arrays, iterators · patterns: filter-in-place, two-pointers
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- STL ↔ Collections ka nakshaa (vector/ArrayList, set/TreeSet, map/TreeMap, unordered_map/HashMap, PQ) yaad rakhna
- Bina pointer wala C++ subset (vector, string, struct, references) se kaam chalana
- C++ ka contest template samajh kar use karna
- 8 pehle ke L1-L2 sawaal (S3-S7 se, wahi sawaal placement se) C++ me dobara hal karna
- C++ ke UB jaal (bahar ka index, overflow, uninitialized) sanitizer se pakadna
lesson: about 2,000 words of English and as many of Hinglish; 11 sections; 4 worked examples (each a whole program in C++ and in Java); 8 quiz questions (5 of them revise the previous stage); dry-run slides: no
previous stage, for the 5 revision questions: S8, Interview mastery: design rounds, pattern pehchaan, OA aur mocks (job raasta); its modules: The interview method · The data structure design round · Pattern recognition, the hard set and the OA · Language rounds and machine coding · Mocks and final preparation; its chapters: coding-interview-process, clean-code-and-self-testing, complexity-communication-and-tradeoffs, design-lru-cache, design-lfu-and-time-based, design-iterators-and-streams, design-randomized-and-counters, randomized-and-math-for-interviews, design-ordered-and-composite-structures, design-from-scratch, pattern-recognition-playbook, hard-interview-set, online-assessment-strategy, cpp-interview-deep-dive, java-interview-deep-dive, java-for-cpp-learners, concurrency-basics, oop-pillars-and-design-principles, machine-coding-round, mock-interviews-phone-screen, mock-interviews-onsite, hiring-process-and-behavioral, final-revision-plan
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori hai
 2. concept: Kab C++ seekhein: CF 2000+ aur ICPC
 3. concept: STL ↔ Collections ka nakshaa
 4. concept: Bina pointer wala C++
 5. concept: Contest template line-by-line
 6. concept: UB ke jaal aur sanitizers
 7. example: Hal kiye udaharan (C++ aur Java)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Aam galtiyan aur galat-fehmiyan
10. interview: Interview me kaise poocha jaata hai
11. summary: Saar aur revision card
C++ notes (Hinglish): Ye chapter C++ ka hai: vector, string, struct, `const&`, `long long`, `sort` + lambda, `bits/stdc++.h`.
Java notes (Hinglish): Tulna: Java ka jo free hai (bounds check, exception) wo C++ me nahi; isliye `-fsanitize` aur `-D_GLIBCXX_DEBUG` ki aadat.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S9/cpp-for-java-learners/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `cp-setup-and-templates`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S9 · cp-setup-and-templates
stage: S9, CP 1: Pupil se Specialist (CF 1300-1600)
stage target: CF 1300-1600 (Pupil → Specialist)
module: s9-contest-craft (module 1 of 5 in S9); curriculum title: Contest ka hunar
placement.module (English, use exactly): Contest craft
chapter: cp-setup-and-templates (chapter 2 of 7 in this module)
chapter title in the curriculum (Hinglish; write your own English title): CP setup: local compiler, template, sanitizers aur contest ka din
position base: 100 (the lesson at position 100; its problems at 101-106, easiest first)
problems: 6 = L1 3 (easy) · L2 3 (medium)
problem positions by level: L1 at 101-103 · L2 at 104-106
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 800-1400 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): stress-testing, fast-io-and-template, dp-pattern-recognition, local-setup-and-debugger
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- equal-sum-one-swap (S4, L2): "Swap One Pair to Make Two Array Sums Equal" · topics: hashing, math, stress-testing · patterns: target-difference-lookup, parity-check, brute-vs-fast-compare
- shortest-first-vs-best (S4, L2): "Shortest-First Booking Against the Most Possible Bookings" · topics: greedy, sorting, stress-testing · patterns: greedy-counterexample, sort-by-end, brute-vs-fast-compare
- days-between-far-dates (S4, L2): "Number of Days Between Two Dates" · topics: math, dates, stress-testing · patterns: count-from-a-fixed-origin, brute-vs-fast-compare
- many-cases-template (S3, L2): "Total Distance Between All Same-Value Pairs" · topics: arrays, counting, math · patterns: multi-test-template, per-case-reset, prefix-count-and-sum
- command-lines-reader (S3, L2): "Process Customer Commands with Blank Lines" · topics: implementation, strings, hashing · patterns: line-by-line-input, running-aggregate, command-dispatch
- big-table-output (S3, L1): "Print a Large Multiplication Price Table" · topics: implementation, math · patterns: table-output
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Apna C++/Java contest template banaye (fast I/O, multi-test loop)
- Multi-test input me reset ki galti se bache
- Local test + stress script taiyaar rakhe
- Contest me kram (padhna, chunna, chhodna) tay kare
- Hidden tests ki soch se edge cases sambhale
lesson: about 2,000 words of English and as many of Hinglish; 12 sections; 3 worked examples (each a whole program in C++ and in Java); 10 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori: kahan kaam aata hai
 2. concept: Local setup ka dohraao (S3 se) aur contest flags
 3. concept: Template: kya rakhein, kya nahi
 4. concept: Multi-test: reset ka jaal
 5. concept: Local testing aur stress script ek command se
 6. concept: Contest ke din ki checklist
 7. example: Hal kiye udaharan (C++ aur Java)
 8. concept: Dry run: kadam-kadam (visual)
 9. note: C++ aur Java: kya alag hai
10. misconception: Aam galtiyan aur galat-fehmiyan
11. interview: Contest me kaise pehchaanein
12. summary: Saar aur revision card
C++ notes (Hinglish): `int t; cin >> t; while (t--) solve();`; global arrays ko har test me poora `memset` mat karo, sirf n tak saaf karo.
Java notes (Hinglish): FastReader + `PrintWriter`; static arrays ko har test me `Arrays.fill(a, 0, n, 0)`; class `Main`.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S9/cp-setup-and-templates/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `observations-and-invariants`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S9 · observations-and-invariants
stage: S9, CP 1: Pupil se Specialist (CF 1300-1600)
stage target: CF 1300-1600 (Pupil → Specialist)
module: s9-contest-craft (module 1 of 5 in S9); curriculum title: Contest ka hunar
placement.module (English, use exactly): Contest craft
chapter: observations-and-invariants (chapter 3 of 7 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Observation-first soch: chhote case, invariants, parity
position base: 200 (the lesson at position 200; its problems at 201-222, easiest first)
problems: 22 = L1 6 (easy) · L2 14 (medium) · L3 2 (hard)
problem positions by level: L1 at 201-206 · L2 at 207-220 · L3 at 221-222
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1000-1600 (spread evenly; the lower levels in the lower half)
asked in interviews: low · ICPC: yes
prerequisites (chapter slugs): cf-800-archetypes, dp-pattern-recognition
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- pattern-proof-tiles (S3, L1): "Count Tilings of a 2 by N Path" · topics: math, dynamic-programming, combinatorics · patterns: pattern-then-proof, linear-recurrence
- triple-under-limit (S3, L1): "Count Triangles with No Angle Above 90 Degrees" · topics: brute-force, math, geometry · patterns: small-range-brute-force, sort-then-check
- small-range-brute-pair (S3, L1): "Rectangle Sides from Area and Perimeter" · topics: brute-force, math, implementation · patterns: small-range-brute-force, fix-one-derive-other
- ration-tins-with-one-pouch (S7, L3): "Bounded Knapsack with a Pouch Weight per Kind" · topics: dynamic-programming, queues · patterns: bounded-knapsack, monotonic-queue
- best-one-way-outing-from-each-camp (S7, L3): "Best One-Way Path Score from Every Tree Node" · topics: dynamic-programming, trees · patterns: rerooting, two-pass-tree-dp
- guest-list-fix-in-blocks (S7, L3): "Edit Distance with Block Insert and Delete Costs" · topics: dynamic-programming, strings · patterns: edit-distance, affine-gap-states
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Brute force se chhote cases ka pattern nikale
- Invariant aur monovariant dhoondhe
- Parity aur mod se 'impossible' cases pehchaane
- Observation ko chhote proof me likhe
lesson: about 2,500 words of English and as many of Hinglish; 14 sections; 4 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori: kahan kaam aata hai
 2. concept: CF A/B/C kaise alag hain
 3. concept: Chhote cases: brute se table
 4. concept: Invariants
 5. concept: Parity aur mod
 6. concept: Jawab ki shakal: sirf 0, 1, 2?
 7. concept: Proof likhna: 3 line
 8. concept: MEX ke sawaal
 9. example: Hal kiye udaharan (C++ aur Java)
10. concept: Dry run: kadam-kadam (visual)
11. note: C++ aur Java: kya alag hai
12. misconception: Aam galtiyan aur galat-fehmiyan
13. interview: Contest me kaise pehchaanein
14. summary: Saar aur revision card
C++ notes (Hinglish): Brute alag function me rakho, chhote n par table chhaapo.
Java notes (Hinglish): Brute aur fast ek file me, flag se chuno.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S9/observations-and-invariants/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `debugging-under-time`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S9 · debugging-under-time
stage: S9, CP 1: Pupil se Specialist (CF 1300-1600)
stage target: CF 1300-1600 (Pupil → Specialist)
module: s9-contest-craft (module 1 of 5 in S9); curriculum title: Contest ka hunar
placement.module (English, use exactly): Contest craft
chapter: debugging-under-time (chapter 4 of 7 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Contest me debugging: WA, TLE, RE ka checklist
position base: 300 (the lesson at position 300; its problems at 301-308, easiest first)
problems: 8 = L2 8 (medium)
problem positions by level: L2 at 301-308
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1400-1800 (spread evenly; the lower levels in the lower half)
asked in interviews: low · ICPC: yes
prerequisites (chapter slugs): cp-setup-and-templates
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- equal-sum-one-swap (S4, L2): "Swap One Pair to Make Two Array Sums Equal" · topics: hashing, math, stress-testing · patterns: target-difference-lookup, parity-check, brute-vs-fast-compare
- shortest-first-vs-best (S4, L2): "Shortest-First Booking Against the Most Possible Bookings" · topics: greedy, sorting, stress-testing · patterns: greedy-counterexample, sort-by-end, brute-vs-fast-compare
- days-between-far-dates (S4, L2): "Number of Days Between Two Dates" · topics: math, dates, stress-testing · patterns: count-from-a-fixed-origin, brute-vs-fast-compare
- many-cases-template (S3, L2): "Total Distance Between All Same-Value Pairs" · topics: arrays, counting, math · patterns: multi-test-template, per-case-reset, prefix-count-and-sum
- command-lines-reader (S3, L2): "Process Customer Commands with Blank Lines" · topics: implementation, strings, hashing · patterns: line-by-line-input, running-aggregate, command-dispatch
- big-table-output (S3, L1): "Print a Large Multiplication Price Table" · topics: implementation, math · patterns: table-output
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- WA par 10-point checklist (overflow, reset, edge, indexing...) se 5 minute me galti dhoondh sakta hai
- TLE ki wajah (algorithm, I/O, constant) alag kar sakta hai
- Debug helpers (debug macro, assert, sanitizers, stack trace) use kar sakta hai
- Faisla kar sakta hai ki kab chhod kar agla problem lena hai
lesson: about 2,000 words of English and as many of Hinglish; 12 sections; 3 worked examples (each a whole program in C++ and in Java); 8 quiz questions; dry-run slides: no
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: contest me samay hi rating hai
 2. concept: WA checklist
 3. concept: TLE checklist
 4. concept: RE/MLE: array size, recursion, memory
 5. concept: Tools: debug print, assert, sanitizers, Java stack trace
 6. concept: 3 minute me stress test khada karna
 7. concept: Kab rukna, kab chhodna
 8. example: Hal kiye udaharan
 9. note: C++ aur Java: kya alag hai
10. misconception: Galat-fehmi: 'code dobara likhna samay ki barbaadi hai'
11. interview: Contest me kaise pehchaanein
12. summary: Saar aur revision card
C++ notes (Hinglish): -D_GLIBCXX_DEBUG (vector bounds check), -fsanitize=address,undefined, #define dbg(x) cerr << #x.
Java notes (Hinglish): Exception ka stack trace line deta hai; java -ea se assert; System.err debug output bada ho to dheema, submit se pehle band karo.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S9/debugging-under-time/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `stress-testing-advanced-and-templates`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S9 · stress-testing-advanced-and-templates
stage: S9, CP 1: Pupil se Specialist (CF 1300-1600)
stage target: CF 1300-1600 (Pupil → Specialist)
module: s9-contest-craft (module 1 of 5 in S9); curriculum title: Contest ka hunar
placement.module (English, use exactly): Contest craft
chapter: stress-testing-advanced-and-templates (chapter 5 of 7 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Stress testing II aur apni template library
position base: 400 (the lesson at position 400; its problems at 401-404, easiest first)
problems: 4 = L3 4 (hard)
problem positions by level: L3 at 401-404
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1400-1900 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): stress-testing, debugging-under-time, trees-as-graphs-cp
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- equal-sum-one-swap (S4, L2): "Swap One Pair to Make Two Array Sums Equal" · topics: hashing, math, stress-testing · patterns: target-difference-lookup, parity-check, brute-vs-fast-compare
- shortest-first-vs-best (S4, L2): "Shortest-First Booking Against the Most Possible Bookings" · topics: greedy, sorting, stress-testing · patterns: greedy-counterexample, sort-by-end, brute-vs-fast-compare
- days-between-far-dates (S4, L2): "Number of Days Between Two Dates" · topics: math, dates, stress-testing · patterns: count-from-a-fixed-origin, brute-vs-fast-compare
- shared-trench-from-any-substation (S6, L3): "Shared Length of Two Tree Paths from One Source" · topics: trees, graphs · patterns: lowest-common-ancestor, binary-lifting, tree-distance
- headworks-site-with-least-relining (S6, L3): "Best Root with the Fewest Edge Metres Reversed" · topics: trees, graphs, dynamic-programming · patterns: rerooting, edge-direction
- longest-test-route-one-old-cable (S6, L2): "Longest Tree Path with at Most One Old Edge" · topics: trees, graphs, dynamic-programming · patterns: tree-dp, tree-diameter
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Trees, graphs, permutations ke random generators bana sakta hai
- Kai sahi jawab wale problems ke liye checker likh sakta hai
- Interactive problems ke liye local interactor + stress kar sakta hai
- Apni tested template library (C++ aur Java) rakh sakta hai
lesson: about 2,000 words of English and as many of Hinglish; 10 sections; 2 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: no
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: 2000+ ke bugs chhote tests me nahi dikhte
 2. concept: Random tree, connected graph, permutation generators
 3. concept: Checker: kai sahi jawab
 4. concept: Interactive stress
 5. concept: Template library: kya, kaise test
 6. example: Hal kiye udaharan
 7. note: C++ aur Java: kya alag hai
 8. misconception: Galat-fehmi: 'library ka code hamesha sahi hai'
 9. interview: Contest me kaise pehchaanein
10. summary: Saar aur revision card
C++ notes (Hinglish): Random tree: har i ke liye parent = rand(0, i-1), phir labels shuffle.
Java notes (Hinglish): Wahi generators Java me; stress loop ek hi JVM me (solve ko method bana kar) tez chalta hai.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S9/stress-testing-advanced-and-templates/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `constant-factor-and-java-performance`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S9 · constant-factor-and-java-performance
stage: S9, CP 1: Pupil se Specialist (CF 1300-1600)
stage target: CF 1300-1600 (Pupil → Specialist)
module: s9-contest-craft (module 1 of 5 in S9); curriculum title: Contest ka hunar
placement.module (English, use exactly): Contest craft
chapter: constant-factor-and-java-performance (chapter 6 of 7 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Constant factor aur Java ki speed: byte reader, primitive collections, packing
position base: 500 (the lesson at position 500; its problems at 501-506, easiest first)
problems: 6 = L2 4 (medium) · L3 2 (hard)
problem positions by level: L2 at 501-504 · L3 at 505-506
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1500-1900 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): cp-setup-and-templates, hash-sets-and-maps
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- anagram-window-count (S3, L2): "Find All Anagram Windows of a Word" · topics: hashing, strings, sliding-window · patterns: fixed-window, count-array, matched-counter
- two-pair-sum-exists (S3, L2): "Find Two Disjoint Pairs with Equal Sum" · topics: hashing, arrays · patterns: pair-sum-map, first-occurrence, early-exit
- subarray-sum-count (S3, L2): "Count Subarrays with Sum Exactly K" · topics: hashing, arrays, prefix-sums · patterns: prefix-sum-count-map, count-earlier-matches
- equal-sum-one-swap (S4, L2): "Swap One Pair to Make Two Array Sums Equal" · topics: hashing, math, stress-testing · patterns: target-difference-lookup, parity-check, brute-vs-fast-compare
- shortest-first-vs-best (S4, L2): "Shortest-First Booking Against the Most Possible Bookings" · topics: greedy, sorting, stress-testing · patterns: greedy-counterexample, sort-by-end, brute-vs-fast-compare
- days-between-far-dates (S4, L2): "Number of Days Between Two Dates" · topics: math, dates, stress-testing · patterns: count-from-a-fixed-origin, brute-vs-fast-compare
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- DataInputStream byte reader se 10^6 numbers tez padhna
- Apne primitive collections (open-addressing long→int map, int heap) likhna
- Pairs ko long[] me pack karke bina boxing sort karna
- Iterative DFS template aur flat arrays se TLE/MLE se bachna
- Kab C++ par switch karna chahiye, ye apne data se tay karna
lesson: about 2,400 words of English and as many of Hinglish; 14 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: sahi Big-O par bhi TLE
 2. concept: DataInputStream byte reader
 3. concept: Apne primitive collections: open-addressing map, int heap
 4. concept: Packing se sort (long[])
 5. concept: Iterative DFS template
 6. concept: Flat arrays aur cache
 7. concept: C++ side: reserve, flat vectors, custom hash
 8. concept: Kab C++ par switch
 9. example: Hal kiye udaharan (C++ aur Java)
10. concept: Dry run: kadam-kadam (visual)
11. note: C++ aur Java: kya alag hai
12. misconception: Galat-fehmi: 'Big-O sahi hai to TLE nahi aayega'
13. interview: Contest me kaise pehchaanein
14. summary: Saar aur revision card
C++ notes (Hinglish): `vector::reserve`, `vector<vector>` ki jagah flat vector + index, `unordered_map` par custom hash + reserve; `endl` nahi.
Java notes (Hinglish): Sawaalon ke TL aise rakhe gaye hain ki naive Java (Scanner, HashMap<Integer>, ArrayList<Integer>[], recursive DFS) fail ho: byte reader, long[] packing, int[] adjacency (head/next), apna IntHeap.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S9/constant-factor-and-java-performance/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `div2-abc-speed`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S9 · div2-abc-speed
stage: S9, CP 1: Pupil se Specialist (CF 1300-1600)
stage target: CF 1300-1600 (Pupil → Specialist)
module: s9-contest-craft (module 1 of 5 in S9); curriculum title: Contest ka hunar
placement.module (English, use exactly): Contest craft
chapter: div2-abc-speed (chapter 7 of 7 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Div 2 A-B-C ki speed
position base: 600 (the lesson at position 600; its problems at 601-624, easiest first)
problems: 24 = L1 10 (easy) · L2 14 (medium)
problem positions by level: L1 at 601-610 · L2 at 611-624
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1000-1600 (spread evenly; the lower levels in the lower half)
asked in interviews: low · ICPC: yes
prerequisites (chapter slugs): observations-and-invariants, debugging-under-time
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- pattern-proof-tiles (S3, L1): "Count Tilings of a 2 by N Path" · topics: math, dynamic-programming, combinatorics · patterns: pattern-then-proof, linear-recurrence
- triple-under-limit (S3, L1): "Count Triangles with No Angle Above 90 Degrees" · topics: brute-force, math, geometry · patterns: small-range-brute-force, sort-then-check
- small-range-brute-pair (S3, L1): "Rectangle Sides from Area and Perimeter" · topics: brute-force, math, implementation · patterns: small-range-brute-force, fix-one-derive-other
- ration-tins-with-one-pouch (S7, L3): "Bounded Knapsack with a Pouch Weight per Kind" · topics: dynamic-programming, queues · patterns: bounded-knapsack, monotonic-queue
- best-one-way-outing-from-each-camp (S7, L3): "Best One-Way Path Score from Every Tree Node" · topics: dynamic-programming, trees · patterns: rerooting, two-pass-tree-dp
- guest-list-fix-in-blocks (S7, L3): "Edit Distance with Block Insert and Delete Costs" · topics: dynamic-programming, strings · patterns: edit-distance, affine-gap-states
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Div 2 A 10 minute, B 20 minute, C 40 minute me AC karne ka abhyaas kar chuka hai
- Template aur aadat se implementation tez kar sakta hai
- Pehle 30 minute ki planning (padho, chuno) kar sakta hai
lesson: about 1,500 words of English and as many of Hinglish; 10 sections; 2 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: rating ka bada hissa speed se aata hai
 2. concept: Timed sets kaise karein
 3. concept: Implementation tez karna: template, aadat
 4. concept: Galti kam: likhne se pehle 2 minute
 5. example: Hal kiye udaharan (C++ aur Java)
 6. concept: Dry run: kadam-kadam (visual)
 7. note: C++ aur Java: kya alag hai
 8. misconception: Aam galtiyan aur galat-fehmiyan
 9. interview: Contest me kaise pehchaanein
10. summary: Saar aur revision card
C++ notes (Hinglish): Template me read/print helpers; for loops ke macros se bacho (padhna mushkil, galti zyada).
Java notes (Hinglish): Template me ni()/nl()/na(n) helpers; IDE ke bina bhi likh sako itna chhota.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S9/div2-abc-speed/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

### S9 module 2: CP maths I (`s9-math-1`)

#### `big-integers-and-precision`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S9 · big-integers-and-precision
stage: S9, CP 1: Pupil se Specialist (CF 1300-1600)
stage target: CF 1300-1600 (Pupil → Specialist)
module: s9-math-1 (module 2 of 5 in S9); curriculum title: CP maths I
placement.module (English, use exactly): CP maths I
chapter: big-integers-and-precision (chapter 1 of 4 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Bade numbers aur precision: BigInteger, __int128, long double
position base: 0 (the lesson at position 0; its problems at 1-6, easiest first)
problems: 6 = L2 3 (medium) · L3 3 (hard)
problem positions by level: L2 at 1-3 · L3 at 4-6
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1500-1900 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): overflow-and-big-numbers, modular-arithmetic-and-fast-power, cp-setup-and-templates
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- handshakes-big (S1, L1): "Count Handshakes Among a Huge Group" · topics: integer-overflow, math, arithmetic · patterns: closed-form-formula, multiply-before-divide, choose-type-by-range
- chessboard-squares-big (S1, L1): "Count All Squares on an N by N Board" · topics: integer-overflow, math, arithmetic · patterns: closed-form-formula, multiply-before-divide, choose-type-by-range
- product-mod-billion (S1, L0): "Remainder of a Large Product" · topics: integer-overflow, modulo, arithmetic · patterns: choose-type-by-range, mod-of-product
- stretch-product-queries-mod (S4, L2): "Range Product Queries Modulo a Prime" · topics: modular-arithmetic, prefix-sums, math · patterns: prefix-products, modular-inverse, range-queries
- divisor-sum-from-factorization (S4, L2): "Count and Sum of Divisors from Prime Factors" · topics: modular-arithmetic, number-theory, math · patterns: modular-inverse, geometric-series-mod, fast-power
- repeated-squaring-steps (S4, L2): "Value After K Rounds of Squaring Modulo a Prime" · topics: modular-arithmetic, math · patterns: fast-power, fermat-exponent-reduction
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Java BigInteger/BigDecimal ka use
- C++ __int128 aur uska print
- Apna big-number jod/guna
- Floating precision ke jaal
lesson: about 2,000 words of English and as many of Hinglish; 11 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori hai
 2. concept: Kab 64-bit kam padta
 3. concept: Java BigInteger
 4. concept: C++ __int128
 5. concept: Precision
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Aam galtiyan aur galat-fehmiyan
10. interview: Contest me kaise pehchaanein
11. summary: Saar aur revision card
C++ notes (Hinglish): __int128 ko cout nahi chhapta: apna print.
Java notes (Hinglish): BigInteger dheema: sirf jahan zaroori.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S9/big-integers-and-precision/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `modular-inverse-and-ncr`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S9 · modular-inverse-and-ncr
stage: S9, CP 1: Pupil se Specialist (CF 1300-1600)
stage target: CF 1300-1600 (Pupil → Specialist)
module: s9-math-1 (module 2 of 5 in S9); curriculum title: CP maths I
placement.module (English, use exactly): CP maths I
chapter: modular-inverse-and-ncr (chapter 2 of 4 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Modular inverse aur nCr mod p
position base: 100 (the lesson at position 100; its problems at 101-114, easiest first)
problems: 14 = L2 10 (medium) · L3 4 (hard)
problem positions by level: L2 at 101-110 · L3 at 111-114
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1400-1900 (spread evenly; the lower levels in the lower half)
asked in interviews: low · ICPC: yes
prerequisites (chapter slugs): modular-arithmetic-and-fast-power, cp-setup-and-templates
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- stretch-product-queries-mod (S4, L2): "Range Product Queries Modulo a Prime" · topics: modular-arithmetic, prefix-sums, math · patterns: prefix-products, modular-inverse, range-queries
- divisor-sum-from-factorization (S4, L2): "Count and Sum of Divisors from Prime Factors" · topics: modular-arithmetic, number-theory, math · patterns: modular-inverse, geometric-series-mod, fast-power
- repeated-squaring-steps (S4, L2): "Value After K Rounds of Squaring Modulo a Prime" · topics: modular-arithmetic, math · patterns: fast-power, fermat-exponent-reduction
- exactly-k-prime-factors (S4, L2): "Count Numbers with K Distinct Prime Factors" · topics: number-theory, prefix-sums · patterns: sieve-of-eratosthenes, count-over-multiples, prefix-count-queries
- square-product-pairs (S4, L2): "Count Pairs Whose Product is a Perfect Square" · topics: number-theory, hashing · patterns: smallest-prime-factor-sieve, square-free-part, count-equal-pairs
- factorial-divisible-power (S4, L2): "Largest Power of M Dividing N Factorial" · topics: number-theory, math · patterns: legendre-formula, prime-factorization, sieve-of-eratosthenes
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Fermat se modular inverse nikal sakta hai (prime mod)
- Factorials aur inverse factorials precompute karke nCr O(1) me de sakta hai
- Extended Euclid se inverse (gcd = 1, mod prime na ho tab bhi) nikal sakta hai
- Pascal triangle wala nCr kab behtar hai bata sakta hai
lesson: about 2,200 words of English and as many of Hinglish; 13 sections; 4 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: counting sawaal 'mod 10^9+7' me
 2. concept: Inverse ka matlab
 3. concept: Fermat: a^(p-2)
 4. concept: Factorial + inverse factorial precompute (O(n))
 5. concept: nCr, nPr, aur n < r ka case
 6. concept: Extended Euclid se inverse
 7. concept: Pascal triangle (n ≤ 5000)
 8. example: Hal kiye udaharan (C++ aur Java)
 9. concept: Dry run: kadam-kadam (visual)
10. note: C++ aur Java: kya alag hai
11. misconception: Galat-fehmi: 'nCr % p = (n! % p) / (r! % p)'
12. interview: Contest me kaise pehchaanein
13. summary: Saar aur revision card
C++ notes (Hinglish): fact aur inv arrays global long long; inv[n] = power(fact[n], MOD - 2), phir ulta loop.
Java notes (Hinglish): static long[] fact, inv; static block me ek baar precompute; Math.floorMod negative ke liye.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S9/modular-inverse-and-ncr/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `combinatorics-basics`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S9 · combinatorics-basics
stage: S9, CP 1: Pupil se Specialist (CF 1300-1600)
stage target: CF 1300-1600 (Pupil → Specialist)
module: s9-math-1 (module 2 of 5 in S9); curriculum title: CP maths I
placement.module (English, use exactly): CP maths I
chapter: combinatorics-basics (chapter 3 of 4 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Combinatorics I: ginti ke tareeke (stars and bars, complement, contribution)
position base: 200 (the lesson at position 200; its problems at 201-218, easiest first)
problems: 18 = L2 11 (medium) · L3 7 (hard)
problem positions by level: L2 at 201-211 · L3 at 212-218
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1400-1900 (spread evenly; the lower levels in the lower half)
asked in interviews: low · ICPC: yes
prerequisites (chapter slugs): modular-inverse-and-ncr, big-integers-and-precision
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- stretch-product-queries-mod (S4, L2): "Range Product Queries Modulo a Prime" · topics: modular-arithmetic, prefix-sums, math · patterns: prefix-products, modular-inverse, range-queries
- divisor-sum-from-factorization (S4, L2): "Count and Sum of Divisors from Prime Factors" · topics: modular-arithmetic, number-theory, math · patterns: modular-inverse, geometric-series-mod, fast-power
- repeated-squaring-steps (S4, L2): "Value After K Rounds of Squaring Modulo a Prime" · topics: modular-arithmetic, math · patterns: fast-power, fermat-exponent-reduction
- handshakes-big (S1, L1): "Count Handshakes Among a Huge Group" · topics: integer-overflow, math, arithmetic · patterns: closed-form-formula, multiply-before-divide, choose-type-by-range
- chessboard-squares-big (S1, L1): "Count All Squares on an N by N Board" · topics: integer-overflow, math, arithmetic · patterns: closed-form-formula, multiply-before-divide, choose-type-by-range
- product-mod-billion (S1, L0): "Remainder of a Large Product" · topics: integer-overflow, modulo, arithmetic · patterns: choose-type-by-range, mod-of-product
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Jod aur guna ke niyam se ginti kar sakta hai
- Stars and bars se distribution gin sakta hai
- Complement counting aur 'har element ka contribution' laga sakta hai
- Pigeonhole se existence prove kar sakta hai
lesson: about 2,500 words of English and as many of Hinglish; 13 sections; 4 worked examples (each a whole program in C++ and in Java); 7 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: CF 1400+ ke counting sawaal
 2. concept: Sum rule, product rule
 3. concept: Permutations, combinations, repetition ke saath
 4. concept: Stars and bars
 5. concept: Complement counting
 6. concept: Contribution technique (har element/pair kitni baar)
 7. concept: Pigeonhole principle
 8. example: Hal kiye udaharan (C++ aur Java)
 9. concept: Dry run: kadam-kadam (visual)
10. note: C++ aur Java: kya alag hai
11. misconception: Galat-fehmi: 'ordered aur unordered ka farq chhota hai'
12. interview: Contest me kaise pehchaanein
13. summary: Saar aur revision card
C++ notes (Hinglish): Brute (next_permutation / bitmask) se formula ko chhote n par jaancho.
Java notes (Hinglish): Brute recursion se formula ko chhote n par jaancho; BigInteger se chhote exact answers milao.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S9/combinatorics-basics/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `sieve-and-factorization-advanced`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S9 · sieve-and-factorization-advanced
stage: S9, CP 1: Pupil se Specialist (CF 1300-1600)
stage target: CF 1300-1600 (Pupil → Specialist)
module: s9-math-1 (module 2 of 5 in S9); curriculum title: CP maths I
placement.module (English, use exactly): CP maths I
chapter: sieve-and-factorization-advanced (chapter 4 of 4 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Number theory II: SPF sieve, linear sieve, divisors ki ginti
position base: 300 (the lesson at position 300; its problems at 301-312, easiest first)
problems: 12 = L2 8 (medium) · L3 4 (hard)
problem positions by level: L2 at 301-308 · L3 at 309-312
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1400-1800 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): number-theory-basics, cp-setup-and-templates
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- exactly-k-prime-factors (S4, L2): "Count Numbers with K Distinct Prime Factors" · topics: number-theory, prefix-sums · patterns: sieve-of-eratosthenes, count-over-multiples, prefix-count-queries
- square-product-pairs (S4, L2): "Count Pairs Whose Product is a Perfect Square" · topics: number-theory, hashing · patterns: smallest-prime-factor-sieve, square-free-part, count-equal-pairs
- factorial-divisible-power (S4, L2): "Largest Power of M Dividing N Factorial" · topics: number-theory, math · patterns: legendre-formula, prime-factorization, sieve-of-eratosthenes
- three-divisor-numbers (S2, L1): "Count Numbers up to N with Exactly Three Divisors" · topics: functions, math, primes, divisors · patterns: helper-function, reduce-to-primes, square-root-bound
- trailing-zeros-factorial (S2, L1): "Trailing Zeros of N Factorial" · topics: functions, math, factorial · patterns: helper-function, count-prime-factors
- lcm-one-to-n (S2, L1): "LCM of All Numbers from 1 to N" · topics: functions, math, gcd-lcm · patterns: helper-function, running-lcm
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Smallest prime factor sieve se har number O(log n) me factorize kar sakta hai
- Linear sieve likh kar uska O(n) samjha sakta hai
- Divisor count/sum aur 'har number ke divisors' list bana sakta hai
- Segmented sieve se [L, R] ke primes nikal sakta hai
lesson: about 2,200 words of English and as many of Hinglish; 12 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: kai numbers ka factorization
 2. concept: SPF sieve
 3. concept: O(log n) me factorize
 4. concept: Linear sieve
 5. concept: Harmonic loop se divisors ki list
 6. concept: Segmented sieve
 7. example: Hal kiye udaharan (C++ aur Java)
 8. concept: Dry run: kadam-kadam (visual)
 9. note: C++ aur Java: kya alag hai
10. misconception: Galat-fehmi: 'har query ke liye √n factorization chalega'
11. interview: Contest me kaise pehchaanein
12. summary: Saar aur revision card
C++ notes (Hinglish): int spf[N] global; divisors ki list ke liye vector<int> d[N] memory dekho (~n ln n entries).
Java notes (Hinglish): int[] spf; divisors ki list ke liye ArrayList[] bhaari: count pehle, phir ek flat int[] (CSR roop).
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S9/sieve-and-factorization-advanced/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

### S9 module 3: Greedy proofs, constructive and bits (`s9-greedy-constructive`)

#### `greedy-proofs-exchange-argument`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S9 · greedy-proofs-exchange-argument
stage: S9, CP 1: Pupil se Specialist (CF 1300-1600)
stage target: CF 1300-1600 (Pupil → Specialist)
module: s9-greedy-constructive (module 3 of 5 in S9); curriculum title: Greedy proofs, constructive aur bits
placement.module (English, use exactly): Greedy proofs, constructive and bits
chapter: greedy-proofs-exchange-argument (chapter 1 of 5 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Greedy II: proof, exchange argument, priority queue
position base: 0 (the lesson at position 0; its problems at 1-18, easiest first)
problems: 18 = L2 12 (medium) · L3 6 (hard)
problem positions by level: L2 at 1-12 · L3 at 13-18
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1400-1900 (spread evenly; the lower levels in the lower half)
asked in interviews: medium · ICPC: yes
prerequisites (chapter slugs): greedy-with-sorting-and-heap, observations-and-invariants
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- fest-props-k-cards (S5, L3): "Buy the Most Items with K Discount Coupons" · topics: greedy, heap · patterns: regret-greedy, greedy-with-heap, two-keys-sort-and-heap, exchange-argument, greedy-counterexample
- onion-mandi-daily-caps (S5, L3): "Maximum Profit Trading with a Daily Limit" · topics: greedy, heap · patterns: regret-greedy, greedy-with-heap, exchange-argument, greedy-counterexample
- gali-slabs-rising-cheapest (S5, L3): "Cheapest Way to Make an Array Non-Decreasing" · topics: greedy, heap · patterns: regret-greedy, greedy-with-heap, exchange-argument, greedy-counterexample
- museum-solo-guard-duty (S5, L3): "Time When Exactly One Guard Is on Duty" · topics: intervals, sorting · patterns: sweep-line
- highway-closure-register (S5, L3): "Close and Open Road Intervals with Point Queries" · topics: intervals, sorting, binary-search · patterns: ordered-map, insert-interval, merge-intervals
- night-market-stalls-open-count (S5, L2): "Count Open Stalls at Each Query Time" · topics: intervals, sorting, binary-search · patterns: sweep-line, difference-array
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Exchange argument se greedy ka proof likh sakta hai
- Deadlines/scheduling ke sawaal sort + heap se hal kar sakta hai
- Interval covering, merging aur min rooms hal kar sakta hai
- 'Regret' greedy (pehle lo, baad me badlo) laga sakta hai
lesson: about 2,500 words of English and as many of Hinglish; 12 sections; 4 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: 1500+ par greedy ko proof chahiye
 2. concept: Exchange argument: kadam-dar-kadam
 3. concept: Sorting key kaise chunein (a+b, a/b, deadline)
 4. concept: Intervals: merge, cover, min rooms
 5. concept: Deadlines aur heap
 6. concept: Regret greedy
 7. example: Hal kiye udaharan (C++ aur Java)
 8. concept: Dry run: kadam-kadam (visual)
 9. note: C++ aur Java: kya alag hai
10. misconception: Galat-fehmi: 'saare samples pass = greedy sahi'
11. interview: Interview aur contest me kaise aata hai
12. summary: Saar aur revision card
C++ notes (Hinglish): Ratio key (a/b) ko double se nahi, cross-multiply (a1 * b2 < a2 * b1) se compare, long long me.
Java notes (Hinglish): Wahi cross-multiply, Long.compare ke saath; comparator me double compare se transitivity tootti hai.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S9/greedy-proofs-exchange-argument/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `constructive-algorithms-2`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S9 · constructive-algorithms-2
stage: S9, CP 1: Pupil se Specialist (CF 1300-1600)
stage target: CF 1300-1600 (Pupil → Specialist)
module: s9-greedy-constructive (module 3 of 5 in S9); curriculum title: Greedy proofs, constructive aur bits
placement.module (English, use exactly): Greedy proofs, constructive and bits
chapter: constructive-algorithms-2 (chapter 2 of 5 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Constructive II: invariants aur bade constructions
position base: 100 (the lesson at position 100; its problems at 101-116, easiest first)
problems: 16 = L2 10 (medium) · L3 6 (hard)
problem positions by level: L2 at 101-110 · L3 at 111-116
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1500-1900 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): constructive-basics, observations-and-invariants
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- diverse-gcd-grid (S4, L2): "Grid Whose Row and Column GCDs Are All Different" · topics: constructive, gcd, number-theory, multiple-test-cases · patterns: lower-bound-then-match, direct-construction, print-any
- odd-sum-blocks-split (S4, L2): "Split Into Exactly K Blocks With Odd Sums" · topics: constructive, parity, multiple-test-cases · patterns: parity-invariant, direct-construction, print-any
- k-distinct-gaps-order (S4, L2): "Permutation With Exactly K Different Gaps" · topics: constructive, permutations, multiple-test-cases · patterns: zig-zag, direct-construction, print-any
- laundry-order-least-waiting (S4, L3): "Order Jobs to Minimise Total Weighted Waiting" · topics: greedy, sorting · patterns: sort-by-ratio, adjacent-exchange-argument, cross-multiplication, custom-comparator
- token-power-game (S4, L2): "Most Points from Energy Cards Used Both Ways" · topics: greedy, sorting, two-pointers · patterns: sort-then-greedy, buy-cheapest-sell-dearest, exchange-argument
- distinct-count-sweets-box (S4, L2): "Fewest Removals to Make All Counts Different" · topics: greedy, sorting · patterns: sort-then-greedy, exchange-argument, stays-ahead
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Operations ke dauran kya nahi badalta (invariant) dhoondh sakta hai
- Ulta (answer se input ki taraf) soch sakta hai
- Graph/permutation/grid ki constructions bana sakta hai
- Operations ki seema (≤ n operations) maan kar plan bana sakta hai
lesson: about 2,400 words of English and as many of Hinglish; 12 sections; 4 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: Div 2 C/D ka bada hissa
 2. concept: Invariants aur monovariants
 3. concept: Ulta socho
 4. concept: Operation-limited constructions
 5. concept: Permutation aur graph constructions
 6. concept: Brute + checker se pattern
 7. example: Hal kiye udaharan (C++ aur Java)
 8. concept: Dry run: kadam-kadam (visual)
 9. note: C++ aur Java: kya alag hai
10. misconception: Galat-fehmi: 'constructive me proof nahi chahiye'
11. interview: Contest me kaise pehchaanein
12. summary: Saar aur revision card
C++ notes (Hinglish): Operations ko vector me jama karo, aakhir me count + list print (fast output).
Java notes (Hinglish): Operations StringBuilder me jama karo; count pehle chahiye to list ka size baad me jodo.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S9/constructive-algorithms-2/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `bitwise-problem-patterns`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S9 · bitwise-problem-patterns
stage: S9, CP 1: Pupil se Specialist (CF 1300-1600)
stage target: CF 1300-1600 (Pupil → Specialist)
module: s9-greedy-constructive (module 3 of 5 in S9); curriculum title: Greedy proofs, constructive aur bits
placement.module (English, use exactly): Greedy proofs, constructive and bits
chapter: bitwise-problem-patterns (chapter 3 of 5 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Bitwise CP: har bit alag, AND/OR ke gun, XOR ke patterns
position base: 200 (the lesson at position 200; its problems at 201-216, easiest first)
problems: 16 = L2 10 (medium) · L3 6 (hard)
problem positions by level: L2 at 201-210 · L3 at 211-216
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1300-1800 (spread evenly; the lower levels in the lower half)
asked in interviews: medium · ICPC: yes
prerequisites (chapter slugs): bitmask-subsets-and-xor-tricks, observations-and-invariants
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- shortest-stretch-or-at-least-k (S4, L3): "Shortest Subarray With OR at Least K" · topics: bit-manipulation, two-pointers, sliding-window · patterns: per-bit-counts, shrinkable-window, monotone-or
- distinct-or-of-stretches (S4, L3): "Count Distinct OR Values of All Subarrays" · topics: bit-manipulation, arrays · patterns: ors-ending-here, monotone-bitwise-chain, dedupe-adjacent
- closest-xor-pair (S4, L2): "Smallest XOR of Any Pair" · topics: bit-manipulation, sorting · patterns: highest-differing-bit, sort-then-adjacent
- best-and-pair (S4, L2): "Largest Bitwise AND of Any Pair" · topics: bit-manipulation, greedy · patterns: greedy-from-top-bit, candidate-filtering
- set-bits-up-to-n (S4, L2): "Count All One Bits From 1 to N" · topics: bit-manipulation, math · patterns: count-per-bit, cycle-counting
- range-and-of-days (S4, L2): "Bitwise AND of All Numbers From L to R" · topics: bit-manipulation · patterns: common-binary-prefix, range-and
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Har bit ko alag dekh kar (per-bit contribution) jawab jod sakta hai
- Prefix XOR se subarray XOR ke sawaal hal kar sakta hai
- a + b = (a ^ b) + 2(a & b) jaisi identities use kar sakta hai
- Upar ke bit se greedy (bit-by-bit jawab banana) kar sakta hai
lesson: about 2,350 words of English and as many of Hinglish; 13 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: CF 1200-1800 me bahut aam
 2. concept: Per-bit contribution
 3. concept: Prefix XOR aur XOR subarrays
 4. concept: Kaam ki identities (sum, xor, and, or)
 5. concept: Bit-by-bit greedy (high se low)
 6. concept: AND/OR subarrays: values sirf log baar badalti hain
 7. concept: Subarray gcd/OR/AND sirf log baar badalta hai
 8. example: Hal kiye udaharan (C++ aur Java)
 9. concept: Dry run: kadam-kadam (visual)
10. note: C++ aur Java: kya alag hai
11. misconception: Galat-fehmi: 'XOR maximum = sabse bade numbers ka XOR'
12. interview: Interview aur contest me kaise aata hai
13. summary: Saar aur revision card
C++ notes (Hinglish): Bit loop 0..30 int ke liye, 0..62 long long ke liye; (x >> b) & 1.
Java notes (Hinglish): (x >> b) & 1 aur long ke liye 1L << b; negative number ka >> sign bit bharta hai.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S9/bitwise-problem-patterns/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `binary-trie-xor`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S9 · binary-trie-xor
stage: S9, CP 1: Pupil se Specialist (CF 1300-1600)
stage target: CF 1300-1600 (Pupil → Specialist)
module: s9-greedy-constructive (module 3 of 5 in S9); curriculum title: Greedy proofs, constructive aur bits
placement.module (English, use exactly): Greedy proofs, constructive and bits
chapter: binary-trie-xor (chapter 4 of 5 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Binary trie: maximum XOR aur bitwise queries
position base: 300 (the lesson at position 300; its problems at 301-307, easiest first)
problems: 7 = L2 4 (medium) · L3 3 (hard)
problem positions by level: L2 at 301-304 · L3 at 305-307
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1600-2000 (spread evenly; the lower levels in the lower half)
asked in interviews: low · ICPC: yes
prerequisites (chapter slugs): trie-basics, bitmask-subsets-and-xor-tricks
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- bus-crews-driver-two-conductors (S6, L3): "Maximum Shared-Prefix Score of One-and-Two Teams" · topics: trie, strings, greedy · patterns: trie, subtree-count, greedy-by-depth
- village-name-one-smudged-letter (S6, L2): "Count Names Matching a Prefix with One Wrong Letter" · topics: trie, strings · patterns: trie, branch-with-one-mismatch
- office-title-longest-rank-ladder (S6, L2): "Longest Chain of Words Where Each Is a Prefix" · topics: trie, strings · patterns: trie, marks-on-path
- shortest-stretch-or-at-least-k (S4, L3): "Shortest Subarray With OR at Least K" · topics: bit-manipulation, two-pointers, sliding-window · patterns: per-bit-counts, shrinkable-window, monotone-or
- distinct-or-of-stretches (S4, L3): "Count Distinct OR Values of All Subarrays" · topics: bit-manipulation, arrays · patterns: ors-ending-here, monotone-bitwise-chain, dedupe-adjacent
- closest-xor-pair (S4, L2): "Smallest XOR of Any Pair" · topics: bit-manipulation, sorting · patterns: highest-differing-bit, sort-then-adjacent
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Numbers ko bits ke trie me daale
- Max XOR jodi O(n · 30) me nikale
- XOR < k wali jodiyan gine
- Offline queries (sort + insert) ke saath trie use kare
lesson: about 2,000 words of English and as many of Hinglish; 12 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori: kahan kaam aata hai
 2. concept: Har number ek bit-path
 3. concept: Max XOR: ulti bit dhoondho
 4. concept: XOR < k ki ginti
 5. concept: Delete ke liye count
 6. concept: Offline queries
 7. example: Hal kiye udaharan (C++ aur Java)
 8. concept: Dry run: kadam-kadam (visual)
 9. note: C++ aur Java: kya alag hai
10. misconception: Aam galtiyan aur galat-fehmiyan
11. interview: Contest me kaise pehchaanein
12. summary: Saar aur revision card
C++ notes (Hinglish): `int trie[N*31][2]` pool; bit loop 30 se 0.
Java notes (Hinglish): `int[][] trie = new int[N*31][2]`; recursion nahi, loop.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S9/binary-trie-xor/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `permutations-and-cycles`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S9 · permutations-and-cycles
stage: S9, CP 1: Pupil se Specialist (CF 1300-1600)
stage target: CF 1300-1600 (Pupil → Specialist)
module: s9-greedy-constructive (module 3 of 5 in S9); curriculum title: Greedy proofs, constructive aur bits
placement.module (English, use exactly): Greedy proofs, constructive and bits
chapter: permutations-and-cycles (chapter 5 of 5 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Permutations aur cycles
position base: 400 (the lesson at position 400; its problems at 401-412, easiest first)
problems: 12 = L2 8 (medium) · L3 4 (hard)
problem positions by level: L2 at 401-408 · L3 at 409-412
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1300-1800 (spread evenly; the lower levels in the lower half)
asked in interviews: low · ICPC: yes
prerequisites (chapter slugs): observations-and-invariants, graph-representation
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- two-corridor-runs-before-the-bell (S6, L1): "Count Two-Edge Paths Within a Time Limit" · topics: graphs, sorting, two-pointers · patterns: adjacency-list, sort-each-list, two-pointers
- shutters-that-leave-one-way-out (S6, L1): "Count Degree-One Nodes After Each Edge Flip" · topics: graphs, matrices, simulation · patterns: adjacency-matrix, degree-count, incremental-update
- rooms-busier-than-their-neighbours (S6, L1): "Nodes with Degree Above Their Neighbours' Average" · topics: graphs, arrays · patterns: degree-count, adjacency-list, integer-comparison
- pattern-proof-tiles (S3, L1): "Count Tilings of a 2 by N Path" · topics: math, dynamic-programming, combinatorics · patterns: pattern-then-proof, linear-recurrence
- triple-under-limit (S3, L1): "Count Triangles with No Angle Above 90 Degrees" · topics: brute-force, math, geometry · patterns: small-range-brute-force, sort-then-check
- small-range-brute-pair (S3, L1): "Rectangle Sides from Area and Perimeter" · topics: brute-force, math, implementation · patterns: small-range-brute-force, fix-one-derive-other
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Permutation ko cycles me tod sakta hai
- Minimum swaps to sort cycles se nikal sakta hai
- Permutation ko k baar lagana (power) cycles se nikal sakta hai
- Inversion parity aur uske sawaal samajh sakta hai
lesson: about 2,200 words of English and as many of Hinglish; 12 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: CF ka baar-baar aane wala object
 2. concept: Permutation = function i → p[i]
 3. concept: Cycle decomposition
 4. concept: Min swaps aur cycle count
 5. concept: Permutation power aur order (cycles ka LCM)
 6. concept: Inverse permutation aur parity
 7. example: Hal kiye udaharan (C++ aur Java)
 8. concept: Dry run: kadam-kadam (visual)
 9. note: C++ aur Java: kya alag hai
10. misconception: Galat-fehmi: '0-index aur 1-index mix karna theek hai'
11. interview: Contest me kaise pehchaanein
12. summary: Saar aur revision card
C++ notes (Hinglish): LCM of cycle lengths bahut bada ho sakta hai: mod me prime powers ka max rakho.
Java notes (Hinglish): Wahi; visited ke liye boolean[]; 1-index input ko turant 0-index me badlo.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S9/permutations-and-cycles/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

### S9 module 4: Sweep, search and new formats (`s9-search-sweep`)

#### `sweep-line-and-coordinate-compression`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S9 · sweep-line-and-coordinate-compression
stage: S9, CP 1: Pupil se Specialist (CF 1300-1600)
stage target: CF 1300-1600 (Pupil → Specialist)
module: s9-search-sweep (module 4 of 5 in S9); curriculum title: Sweep, search aur naye formats
placement.module (English, use exactly): Sweep, search and new formats
chapter: sweep-line-and-coordinate-compression (chapter 1 of 5 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Sweep line, events aur coordinate compression
position base: 0 (the lesson at position 0; its problems at 1-13, easiest first)
problems: 13 = L2 9 (medium) · L3 4 (hard)
problem positions by level: L2 at 1-9 · L3 at 10-13
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1400-1800 (spread evenly; the lower levels in the lower half)
asked in interviews: low · ICPC: yes
prerequisites (chapter slugs): prefix-2d-and-difference-arrays, ordered-sets-and-maps, cp-setup-and-templates
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- paint-then-rectangle-sums (S4, L2): "Rectangle Additions then Rectangle Sum Queries" · topics: difference-arrays, prefix-sums, matrices · patterns: 2d-difference-array, 2d-prefix-sums, range-update-then-range-query
- arithmetic-progression-add (S4, L2): "Range Updates Adding an Increasing Sequence" · topics: difference-arrays, prefix-sums, arrays · patterns: range-update, second-order-difference
- remove-one-booking-max-free (S4, L2): "Cancel One Interval, Keep the Most Days Covered" · topics: difference-arrays, prefix-sums, arrays · patterns: coverage-count, remove-one-interval, difference-then-prefix
- k-nearest-after-updates (S3, L2): "K Nearest Values in a Changing Set" · topics: ordered-set, two-pointers · patterns: walk-outward-from-lower-bound, two-neighbour-check
- merge-bookings-online (S3, L2): "Busy Blocks and Seconds After Each Booking" · topics: ordered-map, intervals · patterns: merge-intervals-online, erase-while-iterating
- best-ticket-for-each (S3, L2): "Give Each Family the Costliest Room That Works" · topics: ordered-set, sorting, greedy · patterns: offline-sweep, floor-query
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Events sort karke sweep karna
- Badi values ko chhote index me compress karna
- 2D difference array lagana
- Overlap ginti aur sabse bhara point nikaalna
lesson: about 2,450 words of English and as many of Hinglish; 12 sections; 4 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori hai
 2. concept: Events
 3. concept: Sweep
 4. concept: Compression
 5. concept: 2D difference
 6. concept: Range me AP jodna: do baar difference
 7. example: Hal kiye udaharan (C++ aur Java)
 8. concept: Dry run: kadam-kadam (visual)
 9. note: C++ aur Java: kya alag hai
10. misconception: Aam galtiyan aur galat-fehmiyan
11. interview: Contest me kaise pehchaanein
12. summary: Saar aur revision card
C++ notes (Hinglish): sort + unique + lower_bound se compress.
Java notes (Hinglish): Sort + dedupe + Arrays.binarySearch se compress.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S9/sweep-line-and-coordinate-compression/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `binary-search-on-reals-and-ternary`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S9 · binary-search-on-reals-and-ternary
stage: S9, CP 1: Pupil se Specialist (CF 1300-1600)
stage target: CF 1300-1600 (Pupil → Specialist)
module: s9-search-sweep (module 4 of 5 in S9); curriculum title: Sweep, search aur naye formats
placement.module (English, use exactly): Sweep, search and new formats
chapter: binary-search-on-reals-and-ternary (chapter 2 of 5 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Real numbers par binary search aur ternary search
position base: 100 (the lesson at position 100; its problems at 101-108, easiest first)
problems: 8 = L2 5 (medium) · L3 3 (hard)
problem positions by level: L2 at 101-105 · L3 at 106-108
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1500-1900 (spread evenly; the lower levels in the lower half)
asked in interviews: low · ICPC: yes
prerequisites (chapter slugs): binary-search-on-answer, cp-setup-and-templates, big-integers-and-precision
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- p-pairs-closest-heights (S4, L3): "Form P Pairs to Minimise the Largest Difference" · topics: binary-search, sorting, greedy · patterns: binary-search-on-answer, minimise-the-maximum, feasibility-check, greedy-check, exchange-argument
- torches-for-night-patrol (S4, L3): "Longest Time K Torches Can Run on Swappable Batteries" · topics: binary-search, sorting, prefix-sums, greedy · patterns: binary-search-on-answer, maximise-the-answer, feasibility-check, capped-sum-check, exchange-or-wrap-around-proof
- letters-erased-still-hidden (S4, L3): "Last Deletion After Which a Subsequence Survives" · topics: binary-search, strings, two-pointers · patterns: binary-search-on-answer, last-true, subsequence-check, time-stamps
- hilltop-in-terrain-grid (S4, L3): "Trace a Peak Search on Columns of a Grid" · topics: binary-search, matrix, arrays · patterns: peak-finding, binary-search-on-columns, precompute-per-column, invariant-proof
- kth-across-three-counters (S4, L3): "Kth Smallest From Prefixes of Three Sorted Lists" · topics: binary-search, arrays, sorting · patterns: binary-search-on-answer, first-true, upper-bound, precompute-counts
- median-of-two-shelves-segments (S4, L3): "Median of Ranges From Two Sorted Arrays" · topics: binary-search, arrays, sorting · patterns: partition-binary-search, first-true, lower-upper-bound
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Fixed iterations (100) se real binary search kare
- Precision aur output format (1e-6) sambhale
- Unimodal function par ternary search lagaye
- Samjhe ternary kab galat hai (plateau)
lesson: about 2,000 words of English and as many of Hinglish; 12 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori: kahan kaam aata hai
 2. concept: Real numbers: lo, hi double
 3. concept: Iterations vs epsilon
 4. concept: Output precision
 5. concept: Ternary search: unimodal
 6. concept: Integer ternary aur plateau ka jaal
 7. example: Hal kiye udaharan (C++ aur Java)
 8. concept: Dry run: kadam-kadam (visual)
 9. note: C++ aur Java: kya alag hai
10. misconception: Aam galtiyan aur galat-fehmiyan
11. interview: Contest me kaise pehchaanein
12. summary: Saar aur revision card
C++ notes (Hinglish): Zyada precision ke liye `long double`; `printf("%.9f")`.
Java notes (Hinglish): `double`; `printf("%.9f%n")`; Locale ka dhyaan (comma vs dot).
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S9/binary-search-on-reals-and-ternary/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `meet-in-the-middle`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S9 · meet-in-the-middle
stage: S9, CP 1: Pupil se Specialist (CF 1300-1600)
stage target: CF 1300-1600 (Pupil → Specialist)
module: s9-search-sweep (module 4 of 5 in S9); curriculum title: Sweep, search aur naye formats
placement.module (English, use exactly): Sweep, search and new formats
chapter: meet-in-the-middle (chapter 3 of 5 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Meet in the middle: 2^n ko 2^(n/2) banao
position base: 200 (the lesson at position 200; its problems at 201-208, easiest first)
problems: 8 = L2 3 (medium) · L3 5 (hard)
problem positions by level: L2 at 201-203 · L3 at 204-208
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1600-2000 (spread evenly; the lower levels in the lower half)
asked in interviews: low · ICPC: yes
prerequisites (chapter slugs): subsets-and-subsequences, binary-search-boundaries, cp-setup-and-templates
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- no-adjacent-stalls (S5, L2): "Count Non-Adjacent Subsets with Sum at Least S" · topics: recursion, backtracking · patterns: pick-or-skip, pruning
- kth-subset-in-dictionary-order (S5, L2): "K-th Subset in Dictionary Order" · topics: recursion, backtracking · patterns: pick-or-skip, leap-of-faith, skip-a-block
- closest-equal-teams (S5, L2): "Split into Two Equal-Size Teams Fairly" · topics: recursion, backtracking · patterns: pick-or-skip, pruning
- hilltop-in-terrain-grid (S4, L3): "Trace a Peak Search on Columns of a Grid" · topics: binary-search, matrix, arrays · patterns: peak-finding, binary-search-on-columns, precompute-per-column, invariant-proof
- kth-across-three-counters (S4, L3): "Kth Smallest From Prefixes of Three Sorted Lists" · topics: binary-search, arrays, sorting · patterns: binary-search-on-answer, first-true, upper-bound, precompute-counts
- median-of-two-shelves-segments (S4, L3): "Median of Ranges From Two Sorted Arrays" · topics: binary-search, arrays, sorting · patterns: partition-binary-search, first-true, lower-upper-bound
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- 2^n ko do 2^(n/2) me tod sakta hai
- Do halves ke results sort + binary search/two pointers se jod sakta hai
- n ≤ 40 jaise constraints pehchaan sakta hai
- Memory aur time ka hisaab (2^20 ≈ 10^6) laga sakta hai
lesson: about 1,900 words of English and as many of Hinglish; 10 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: n ≤ 40 ka ishaara
 2. concept: Aadha-aadha baanto
 3. concept: Jodna: sort + two pointers
 4. concept: Subset sum, XOR, count ke variants
 5. example: Hal kiye udaharan (C++ aur Java)
 6. concept: Dry run: kadam-kadam (visual)
 7. note: C++ aur Java: kya alag hai
 8. misconception: Galat-fehmi: 'MITM har exponential ko theek kar deta hai'
 9. interview: Contest me kaise pehchaanein
10. summary: Saar aur revision card
C++ notes (Hinglish): vector<long long> halves; sort + two pointers.
Java notes (Hinglish): long[] halves aur Arrays.sort(long[]) (shuffle ke baad); boxing se bacho.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S9/meet-in-the-middle/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `interactive-problems-intro`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S9 · interactive-problems-intro
stage: S9, CP 1: Pupil se Specialist (CF 1300-1600)
stage target: CF 1300-1600 (Pupil → Specialist)
module: s9-search-sweep (module 4 of 5 in S9); curriculum title: Sweep, search aur naye formats
placement.module (English, use exactly): Sweep, search and new formats
chapter: interactive-problems-intro (chapter 4 of 5 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Interactive problems I: judge se baat karna
position base: 300 (the lesson at position 300; its problems at 301-308, easiest first)
problems: 8 = L2 5 (medium) · L3 3 (hard)
problem positions by level: L2 at 301-305 · L3 at 306-308
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1400-1800 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): binary-search-boundaries, cp-setup-and-templates
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- hilltop-in-terrain-grid (S4, L3): "Trace a Peak Search on Columns of a Grid" · topics: binary-search, matrix, arrays · patterns: peak-finding, binary-search-on-columns, precompute-per-column, invariant-proof
- kth-across-three-counters (S4, L3): "Kth Smallest From Prefixes of Three Sorted Lists" · topics: binary-search, arrays, sorting · patterns: binary-search-on-answer, first-true, upper-bound, precompute-counts
- median-of-two-shelves-segments (S4, L3): "Median of Ranges From Two Sorted Arrays" · topics: binary-search, arrays, sorting · patterns: partition-binary-search, first-true, lower-upper-bound
- k-closest-stalls (S4, L2): "K Closest Positions to a Point" · topics: binary-search, arrays · patterns: k-closest-elements, binary-search-window-start
- flattened-grid-search (S4, L2): "Search a Grid Sorted Row by Row" · topics: binary-search, matrices · patterns: grid-as-sorted-list, index-to-row-column
- rotated-shelf-search (S4, L2): "Search in a Rotated Sorted Array" · topics: binary-search, arrays · patterns: rotated-sorted-array, find-the-pivot
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Interactive protocol (query bhejo, jawab padho) samajh kar sahi flush ke saath likh sakta hai
- Query budget (jaise ≤ 30) se algorithm (binary search) chun sakta hai
- Idleness limit aur flush ki galti jaise verdicts debug kar sakta hai
- Local interactor bana kar test kar sakta hai
lesson: about 2,000 words of English and as many of Hinglish; 12 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: CF aur ICPC me aate hain, alag skill
 2. concept: Protocol: '?' query, '!' answer
 3. concept: Flush: kyun aur kaise
 4. concept: Query budget se algorithm
 5. concept: Binary search aur halving wale interactive
 6. concept: Local testing: apna interactor
 7. example: Hal kiye udaharan (C++ aur Java)
 8. concept: Dry run: kadam-kadam (visual)
 9. note: C++ aur Java: kya alag hai
10. misconception: Galat-fehmi: 'output buffer apne aap chala jaayega'
11. interview: Contest me kaise pehchaanein
12. summary: Saar aur revision card
C++ notes (Hinglish): cout << ... << endl (flush) ya cout.flush(); sync_with_stdio(false) ke saath bhi flush zaroori.
Java notes (Hinglish): PrintWriter ke saath har query ke baad out.flush(); BufferedReader se jawab padho (Scanner bhi chalega par template ek rakho).
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S9/interactive-problems-intro/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `games-basics`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S9 · games-basics
stage: S9, CP 1: Pupil se Specialist (CF 1300-1600)
stage target: CF 1300-1600 (Pupil → Specialist)
module: s9-search-sweep (module 4 of 5 in S9); curriculum title: Sweep, search aur naye formats
placement.module (English, use exactly): Sweep, search and new formats
chapter: games-basics (chapter 5 of 5 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Games ka parichay: jeet-haar states, symmetry, Nim
position base: 400 (the lesson at position 400; its problems at 401-408, easiest first)
problems: 8 = L1 2 (easy) · L2 5 (medium) · L3 1 (hard)
problem positions by level: L1 at 401-402 · L2 at 403-407 · L3 at 408
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1300-1700 (spread evenly; the lower levels in the lower half)
asked in interviews: low · ICPC: yes
prerequisites (chapter slugs): dp-1d, observations-and-invariants
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- vegetable-truck-one-long-drive (S7, L3): "Cheapest Route with One Extra Long Jump Allowed" · topics: dynamic-programming, arrays · patterns: linear-dp, sliding-window-minimum, monotonic-queue, two-states
- harvester-rentals-with-idle-days (S7, L2): "Most Profit from Fixed Length Jobs with Gaps" · topics: dynamic-programming, arrays · patterns: linear-dp, take-or-skip, prefix-sums
- flooded-field-stone-hops (S7, L2): "Count Ways to Cross with Bounded Jumps" · topics: dynamic-programming, strings · patterns: linear-dp, count-ways, sliding-window-sum
- pipe-joining-longer-cost (S7, L2): "Merge Neighbouring Pipes with the Longer One's Cost" · topics: dynamic-programming, recursion · patterns: interval-dp, merge-cost
- garba-steps-chain-bonus (S7, L2): "Common Subsequence Score with a Streak Bonus" · topics: dynamic-programming, strings · patterns: longest-common-subsequence, ends-with-state
- spice-shelf-swap-fix (S7, L2): "Edit Distance with Adjacent Swaps and Own Costs" · topics: dynamic-programming, strings · patterns: edit-distance, adjacent-swap
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Winning/losing positions ki table banana
- Symmetry aur mirror strategy pehchaanna
- Nim ka XOR niyam lagana
- Chhote case brute se game pattern nikaalna
lesson: about 2,000 words of English and as many of Hinglish; 11 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori hai
 2. concept: Win/lose states
 3. concept: Symmetry
 4. concept: Nim
 5. concept: Brute se pattern
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Aam galtiyan aur galat-fehmiyan
10. interview: Contest me kaise pehchaanein
11. summary: Saar aur revision card
C++ notes (Hinglish): Chhote n par win/lose table `vector<int> win(n + 1)` bottom-up; recursion se memo karo to depth ka dhyaan; pattern brute se chhaapo phir formula.
Java notes (Hinglish): Wahi table `boolean[]` me; Nim XOR `^`; brute ke liye bitmask states `int` me, HashMap<Long,Boolean> se bacho (dheema).
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S9/games-basics/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

### S9 module 5: The rating plan and the S9 ladder (`s9-practice`)

#### `virtual-contests-and-rating-plan`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S9 · virtual-contests-and-rating-plan
stage: S9, CP 1: Pupil se Specialist (CF 1300-1600)
stage target: CF 1300-1600 (Pupil → Specialist)
module: s9-practice (module 5 of 5 in S9); curriculum title: Rating ka plan aur S9 ka ladder
placement.module (English, use exactly): The rating plan and the S9 ladder
chapter: virtual-contests-and-rating-plan (chapter 1 of 2 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Virtual contests aur rating ka plan
position base: 0 (the lesson at position 0; its problems at 1-8, easiest first)
problems: 8 = L2 4 (medium) · L3 4 (hard)
problem positions by level: L2 at 1-4 · L3 at 5-8
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1500-1800 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): div2-abc-speed, upsolving-and-practice-log
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- upsolve-time-budget (S4, L2): "Most Problems Solvable Within a Time Budget" · topics: sorting, prefix-sums, binary-search · patterns: greedy-shortest-first, last-true
- rating-stays-above (S4, L2): "First Contest After Which the Rating Stayed at Target" · topics: binary-search, arrays · patterns: suffix-minimum, first-true
- weakest-category-in-days (S4, L2): "Most Frequent Category in a Range of the Log" · topics: prefix-sums, arrays · patterns: range-count-queries, prefix-count-per-value
- equal-sum-one-swap (S4, L2): "Swap One Pair to Make Two Array Sums Equal" · topics: hashing, math, stress-testing · patterns: target-difference-lookup, parity-check, brute-vs-fast-compare
- shortest-first-vs-best (S4, L2): "Shortest-First Booking Against the Most Possible Bookings" · topics: greedy, sorting, stress-testing · patterns: greedy-counterexample, sort-by-end, brute-vs-fast-compare
- days-between-far-dates (S4, L2): "Number of Days Between Two Dates" · topics: math, dates, stress-testing · patterns: count-from-a-fixed-origin, brute-vs-fast-compare
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Hafte ka plan (2 virtual + upsolve + 1 topic) bana kar chala sakta hai
- Contest performance ka analysis (samay kahan gaya) kar sakta hai
- Rating plateau todne ke liye kamzor topics chun sakta hai
- Div 2 D tak 'padhna → idea → proof → code' ka samay baant sakta hai
lesson: about 1,600 words of English and as many of Hinglish; 10 sections; 2 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: no
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: 1600 se 1900 sabse lamba safar
 2. concept: Virtual contest ka sahi tareeka
 3. concept: Performance analysis sheet
 4. concept: Plateau: kya badlein
 5. concept: Kamzor topic ka plan
 6. example: Hal kiye udaharan
 7. note: C++ aur Java: kya alag hai
 8. misconception: Aam galtiyan aur galat-fehmiyan
 9. interview: Contest me kaise pehchaanein
10. summary: Saar aur revision card
C++ notes (Hinglish): Template library ko is stage me 'tested' mark karo (har snippet ka stress test).
Java notes (Hinglish): Java snippets ka JIT warm-up dhyan me rakho: chhote tests par dheema dikhna sach nahi.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S9/virtual-contests-and-rating-plan/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `ladder-1500-1700`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S9 · ladder-1500-1700
stage: S9, CP 1: Pupil se Specialist (CF 1300-1600)
stage target: CF 1300-1600 (Pupil → Specialist)
module: s9-practice (module 5 of 5 in S9); curriculum title: Rating ka plan aur S9 ka ladder
placement.module (English, use exactly): The rating plan and the S9 ladder
chapter: ladder-1500-1700 (chapter 2 of 2 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Ladder 1500-1700: Specialist ka mixed set
position base: 100 (the lesson at position 100; its problems at 101-135, easiest first)
problems: 35 = L2 31 (medium) · L3 4 (hard)
problem positions by level: L2 at 101-131 · L3 at 132-135
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1500-1700
rating buckets (rating: problems): 1500: 10 · 1600: 12 · 1700: 9 · 1800: 4 (stretch)
asked in interviews: low · ICPC: yes
prerequisites (chapter slugs): stress-testing-advanced-and-templates, constant-factor-and-java-performance, combinatorics-basics, sieve-and-factorization-advanced, greedy-proofs-exchange-argument, constructive-algorithms-2, bitwise-problem-patterns, binary-trie-xor, permutations-and-cycles, sweep-line-and-coordinate-compression, binary-search-on-reals-and-ternary, meet-in-the-middle, interactive-problems-intro, games-basics, virtual-contests-and-rating-plan
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- equal-sum-one-swap (S4, L2): "Swap One Pair to Make Two Array Sums Equal" · topics: hashing, math, stress-testing · patterns: target-difference-lookup, parity-check, brute-vs-fast-compare
- shortest-first-vs-best (S4, L2): "Shortest-First Booking Against the Most Possible Bookings" · topics: greedy, sorting, stress-testing · patterns: greedy-counterexample, sort-by-end, brute-vs-fast-compare
- days-between-far-dates (S4, L2): "Number of Days Between Two Dates" · topics: math, dates, stress-testing · patterns: count-from-a-fixed-origin, brute-vs-fast-compare
- shared-trench-from-any-substation (S6, L3): "Shared Length of Two Tree Paths from One Source" · topics: trees, graphs · patterns: lowest-common-ancestor, binary-lifting, tree-distance
- headworks-site-with-least-relining (S6, L3): "Best Root with the Fewest Edge Metres Reversed" · topics: trees, graphs, dynamic-programming · patterns: rerooting, edge-direction
- longest-test-route-one-old-cable (S6, L2): "Longest Tree Path with at Most One Old Edge" · topics: trees, graphs, dynamic-programming · patterns: tree-dp, tree-diameter
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Bina topic tag ke 1500-1700 band ke sawaalon me sahi technique pehchaane
- Contest jaisi time-limit me sawaalon ka kram aur samay tay kare
- Har galat ya adhoore sawaal ko 24 ghante me upsolve karke galti-diary me likhe
- Is stage ke 10 sabse aam jaal pehchaan kar unse bache
lesson: about 1,300 words of English and as many of Hinglish; 10 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: no
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Is set ka lakshya
 2. concept: Topic chhupa kyun: contest aur interview jaisa abhyaas
 3. concept: Kram aur time plan (kab hint, kab editorial)
 4. concept: Pattern pehchaano: clue se auzaar (nakshaa)
 5. example: Mixed worked examples
 6. misconception: 10 sabse aam galtiyan (is stage ki)
 7. concept: Upsolve aur galti-diary
 8. note: C++ aur Java: jaal ki list
 9. interview: Sawaal-jawab: contest aur interview me
10. summary: Saar aur revision card
C++ notes (Hinglish): Har solve ke baad check: INF overflow, mod ke baad negative, global arrays ka reset.
Java notes (Hinglish): Har solve ke baad check: PriorityQueue comparator, recursion depth, static arrays reuse, PrintWriter flush.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S9/ladder-1500-1700/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

## S10: CP 2: Specialist se Expert (CF 1600-1900)

Target: CF 1600-1900 (Specialist → Expert) · ICPC regional ke medium sawaal.

### S10 module 1: Range query structures (`s10-range-queries`)

#### `sparse-table-and-rmq`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S10 · sparse-table-and-rmq
stage: S10, CP 2: Specialist se Expert (CF 1600-1900)
stage target: CF 1600-1900 (Specialist → Expert) · ICPC regional ke medium sawaal
module: s10-range-queries (module 1 of 8 in S10); curriculum title: Range query structures
placement.module (English, use exactly): Range query structures
chapter: sparse-table-and-rmq (chapter 1 of 5 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Sparse table aur RMQ: O(1) range min/max/gcd
position base: 0 (the lesson at position 0; its problems at 1-10, easiest first)
problems: 10 = L2 5 (medium) · L3 5 (hard)
problem positions by level: L2 at 1-5 · L3 at 6-10
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1500-1900 (spread evenly; the lower levels in the lower half)
asked in interviews: low · ICPC: yes
prerequisites (chapter slugs): cp-setup-and-templates, bit-manipulation-basics
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- best-and-pair (S4, L2): "Largest Bitwise AND of Any Pair" · topics: bit-manipulation, greedy · patterns: greedy-from-top-bit, candidate-filtering
- set-bits-up-to-n (S4, L2): "Count All One Bits From 1 to N" · topics: bit-manipulation, math · patterns: count-per-bit, cycle-counting
- range-and-of-days (S4, L2): "Bitwise AND of All Numbers From L to R" · topics: bit-manipulation · patterns: common-binary-prefix, range-and
- equal-sum-one-swap (S4, L2): "Swap One Pair to Make Two Array Sums Equal" · topics: hashing, math, stress-testing · patterns: target-difference-lookup, parity-check, brute-vs-fast-compare
- shortest-first-vs-best (S4, L2): "Shortest-First Booking Against the Most Possible Bookings" · topics: greedy, sorting, stress-testing · patterns: greedy-counterexample, sort-by-end, brute-vs-fast-compare
- days-between-far-dates (S4, L2): "Number of Days Between Two Dates" · topics: math, dates, stress-testing · patterns: count-from-a-fixed-origin, brute-vs-fast-compare
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Sparse table O(n log n) me bana kar range min/max O(1) me de sakta hai
- Idempotent (min, max, gcd) aur non-idempotent (sum) operations ka farq bata sakta hai
- log table precompute kar sakta hai
- Sparse table + binary search ke sawaal hal kar sakta hai
lesson: about 2,000 words of English and as many of Hinglish; 12 sections; 3 worked examples (each a whole program in C++ and in Java); 10 quiz questions (5 of them revise the previous stage); dry-run slides: yes, at least 1
previous stage, for the 5 revision questions: S9, CP 1: Pupil se Specialist (CF 1300-1600); its modules: Contest craft · CP maths I · Greedy proofs, constructive and bits · Sweep, search and new formats · The rating plan and the S9 ladder; its chapters: cpp-for-java-learners, cp-setup-and-templates, observations-and-invariants, debugging-under-time, stress-testing-advanced-and-templates, constant-factor-and-java-performance, div2-abc-speed, big-integers-and-precision, modular-inverse-and-ncr, combinatorics-basics, sieve-and-factorization-advanced, greedy-proofs-exchange-argument, constructive-algorithms-2, bitwise-problem-patterns, binary-trie-xor, permutations-and-cycles, sweep-line-and-coordinate-compression, binary-search-on-reals-and-ternary, meet-in-the-middle, interactive-problems-intro, games-basics, virtual-contests-and-rating-plan, ladder-1500-1700
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: static array par tez range query
 2. concept: Powers of two ke blocks
 3. concept: Build aur query
 4. concept: Idempotent kyun zaroori
 5. concept: GCD sparse table
 6. concept: Sparse table par binary search
 7. example: Hal kiye udaharan (C++ aur Java)
 8. concept: Dry run: kadam-kadam (visual)
 9. note: C++ aur Java: kya alag hai
10. misconception: Galat-fehmi: 'sparse table updates sambhal leti hai'
11. interview: Contest me kaise pehchaanein
12. summary: Saar aur revision card
C++ notes (Hinglish): __lg(x) ya 31 - __builtin_clz(x) se log; int st[LOG][N] global.
Java notes (Hinglish): 31 - Integer.numberOfLeadingZeros(x); int[][] st = new int[LOG][n] (LOG pehla dimension).
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S10/sparse-table-and-rmq/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `fenwick-tree`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S10 · fenwick-tree
stage: S10, CP 2: Specialist se Expert (CF 1600-1900)
stage target: CF 1600-1900 (Specialist → Expert) · ICPC regional ke medium sawaal
module: s10-range-queries (module 1 of 8 in S10); curriculum title: Range query structures
placement.module (English, use exactly): Range query structures
chapter: fenwick-tree (chapter 2 of 5 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Fenwick tree (BIT): updates ke saath prefix sums
position base: 100 (the lesson at position 100; its problems at 101-115, easiest first)
problems: 15 = L2 8 (medium) · L3 7 (hard)
problem positions by level: L2 at 101-108 · L3 at 109-115
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1500-1900 (spread evenly; the lower levels in the lower half)
asked in interviews: medium · ICPC: yes
prerequisites (chapter slugs): prefix-sums, bit-manipulation-basics, constraints-to-algorithm
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- stock-days-queries (S4, L2): "Sum of Running Totals over a Range" · topics: prefix-sums, arrays · patterns: range-sum-queries, prefix-of-prefix
- min-flips-sorted-signal (S4, L2): "Fewest Flips to Make a Binary String Sorted" · topics: prefix-sums, strings · patterns: prefix-count, split-point
- fair-removal-count (S4, L2): "Removals that Balance Odd and Even Positions" · topics: prefix-sums, arrays · patterns: prefix-sum-by-parity, remove-one-element, split-left-right
- best-and-pair (S4, L2): "Largest Bitwise AND of Any Pair" · topics: bit-manipulation, greedy · patterns: greedy-from-top-bit, candidate-filtering
- set-bits-up-to-n (S4, L2): "Count All One Bits From 1 to N" · topics: bit-manipulation, math · patterns: count-per-bit, cycle-counting
- range-and-of-days (S4, L2): "Bitwise AND of All Numbers From L to R" · topics: bit-manipulation · patterns: common-binary-prefix, range-and
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Point update + prefix sum O(log n) me BIT se kar sakta hai
- Range update + point query aur range update + range query kar sakta hai
- BIT se inversions aur 'kitne chhote pehle aaye' gin sakta hai
- BIT par binary descent se k-th element (order statistics) nikal sakta hai
lesson: about 2,400 words of English and as many of Hinglish; 13 sections; 4 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: prefix sum jo badal bhi sake
 2. concept: lowbit aur BIT ka dhaancha
 3. concept: update aur query
 4. concept: Range update ke tricks (do BIT)
 5. concept: Inversions aur counting
 6. concept: k-th element: BIT par binary lifting
 7. concept: 2D BIT ki jhalak
 8. example: Hal kiye udaharan (C++ aur Java)
 9. concept: Dry run: kadam-kadam (visual)
10. note: C++ aur Java: kya alag hai
11. misconception: Galat-fehmi: 'BIT 0-indexed bhi waise hi chalega'
12. interview: Interview aur contest me kaise aata hai
13. summary: Saar aur revision card
C++ notes (Hinglish): long long sums; pb_ds ordered_set se tulna (BIT tez aur chhota).
Java notes (Hinglish): BIT + coordinate compression = Java me ordered_set ka badla (rank aur k-th); long[] sums.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S10/fenwick-tree/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `segment-tree-basics`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S10 · segment-tree-basics
stage: S10, CP 2: Specialist se Expert (CF 1600-1900)
stage target: CF 1600-1900 (Specialist → Expert) · ICPC regional ke medium sawaal
module: s10-range-queries (module 1 of 8 in S10); curriculum title: Range query structures
placement.module (English, use exactly): Range query structures
chapter: segment-tree-basics (chapter 3 of 5 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Segment tree I: kisi bhi associative operation par range query
position base: 200 (the lesson at position 200; its problems at 201-217, easiest first)
problems: 17 = L2 8 (medium) · L3 9 (hard)
problem positions by level: L2 at 201-208 · L3 at 209-217
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1600-2000 (spread evenly; the lower levels in the lower half)
asked in interviews: medium · ICPC: yes
prerequisites (chapter slugs): fenwick-tree, recursion-tree-and-leap-of-faith
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- kth-call-in-tree (S5, L2): "Argument of the K-th Call in a Recursion" · topics: recursion · patterns: recursion-tree, leap-of-faith, call-count
- boss-chain-depths (S5, L2): "Depth of Every Employee Below Top Bosses" · topics: recursion, arrays · patterns: leap-of-faith, deep-recursion, memoization
- bead-necklace-count (S5, L2): "Count Red Beads in a Recursive String" · topics: recursion, divide-and-conquer · patterns: leap-of-faith, recursion-tree, halving, call-count
- stock-days-queries (S4, L2): "Sum of Running Totals over a Range" · topics: prefix-sums, arrays · patterns: range-sum-queries, prefix-of-prefix
- min-flips-sorted-signal (S4, L2): "Fewest Flips to Make a Binary String Sorted" · topics: prefix-sums, strings · patterns: prefix-count, split-point
- fair-removal-count (S4, L2): "Removals that Balance Odd and Even Positions" · topics: prefix-sums, arrays · patterns: prefix-sum-by-parity, remove-one-element, split-left-right
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Recursive segment tree build/update/query likh sakta hai
- Kisi bhi associative operation ke liye node merge likh sakta hai (max subarray sum node bhi)
- Segment tree descent se 'pehla index jahan ≥ x' nikal sakta hai
- Iterative (bottom-up) segment tree jaanta hai
lesson: about 2,500 words of English and as many of Hinglish; 12 sections; 4 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: range query + update, kisi bhi operation ke liye
 2. concept: Tree ka roop: 4n size
 3. concept: Build, point update, range query
 4. concept: Node merge: sum, min, gcd, max subarray
 5. concept: Descent: condition wala pehla index, k-th one
 6. concept: Iterative segment tree
 7. example: Hal kiye udaharan (C++ aur Java)
 8. concept: Dry run: kadam-kadam (visual)
 9. note: C++ aur Java: kya alag hai
10. misconception: Galat-fehmi: 'recursive me size 2n kaafi hai'
11. interview: Interview aur contest me kaise aata hai
12. summary: Saar aur revision card
C++ notes (Hinglish): struct Node + merge function; vector<Node> t(4 * n).
Java notes (Hinglish): Node objects ki jagah parallel arrays (sum[], mx[]) tez aur halki; recursion depth sirf log n (safe).
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S10/segment-tree-basics/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `segment-tree-lazy-propagation`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S10 · segment-tree-lazy-propagation
stage: S10, CP 2: Specialist se Expert (CF 1600-1900)
stage target: CF 1600-1900 (Specialist → Expert) · ICPC regional ke medium sawaal
module: s10-range-queries (module 1 of 8 in S10); curriculum title: Range query structures
placement.module (English, use exactly): Range query structures
chapter: segment-tree-lazy-propagation (chapter 4 of 5 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Segment tree II: lazy propagation (range update + range query)
position base: 300 (the lesson at position 300; its problems at 301-316, easiest first)
problems: 16 = L2 3 (medium) · L3 13 (hard)
problem positions by level: L2 at 301-303 · L3 at 304-316
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1800-2100 (spread evenly; the lower levels in the lower half)
asked in interviews: low · ICPC: yes
prerequisites (chapter slugs): segment-tree-basics
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- kth-call-in-tree (S5, L2): "Argument of the K-th Call in a Recursion" · topics: recursion · patterns: recursion-tree, leap-of-faith, call-count
- boss-chain-depths (S5, L2): "Depth of Every Employee Below Top Bosses" · topics: recursion, arrays · patterns: leap-of-faith, deep-recursion, memoization
- bead-necklace-count (S5, L2): "Count Red Beads in a Recursive String" · topics: recursion, divide-and-conquer · patterns: leap-of-faith, recursion-tree, halving, call-count
- stock-days-queries (S4, L2): "Sum of Running Totals over a Range" · topics: prefix-sums, arrays · patterns: range-sum-queries, prefix-of-prefix
- min-flips-sorted-signal (S4, L2): "Fewest Flips to Make a Binary String Sorted" · topics: prefix-sums, strings · patterns: prefix-count, split-point
- fair-removal-count (S4, L2): "Removals that Balance Odd and Even Positions" · topics: prefix-sums, arrays · patterns: prefix-sum-by-parity, remove-one-element, split-left-right
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Range add + range sum lazy ke saath likh sakta hai
- Range assign + range add jaise do lazy tags ka kram sahi rakh sakta hai
- push/apply ka template bana sakta hai
- Lazy ki galtiyan (push bhoolna) stress test se pakad sakta hai
lesson: about 2,500 words of English and as many of Hinglish; 13 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: range update + range query
 2. concept: Lazy ka idea: 'baad me batayenge'
 3. concept: apply, push, pull
 4. concept: Range add / range sum
 5. concept: Range assign + add: tags ka compose
 6. concept: Lazy ke aam bugs
 7. concept: Rectangles ke union ka area: sweep + count-cover segment tree
 8. example: Hal kiye udaharan (C++ aur Java)
 9. concept: Dry run: kadam-kadam (visual)
10. note: C++ aur Java: kya alag hai
11. misconception: Galat-fehmi: 'lazy sirf sum ke liye hai'
12. interview: Contest me kaise pehchaanein
13. summary: Saar aur revision card
C++ notes (Hinglish): Template class (apply/merge as lambdas ya struct) taaki har problem me sirf node badle.
Java notes (Hinglish): Generics se boxing: har problem ke liye long[] arrays wala chhota class copy karke badlo.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S10/segment-tree-lazy-propagation/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `offline-queries`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S10 · offline-queries
stage: S10, CP 2: Specialist se Expert (CF 1600-1900)
stage target: CF 1600-1900 (Specialist → Expert) · ICPC regional ke medium sawaal
module: s10-range-queries (module 1 of 8 in S10); curriculum title: Range query structures
placement.module (English, use exactly): Range query structures
chapter: offline-queries (chapter 5 of 5 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Offline queries: sort karke jawab, sweep + BIT
position base: 400 (the lesson at position 400; its problems at 401-411, easiest first)
problems: 11 = L2 4 (medium) · L3 7 (hard)
problem positions by level: L2 at 401-404 · L3 at 405-411
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1600-2000 (spread evenly; the lower levels in the lower half)
asked in interviews: low · ICPC: yes
prerequisites (chapter slugs): fenwick-tree, sweep-line-and-coordinate-compression
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- stock-days-queries (S4, L2): "Sum of Running Totals over a Range" · topics: prefix-sums, arrays · patterns: range-sum-queries, prefix-of-prefix
- min-flips-sorted-signal (S4, L2): "Fewest Flips to Make a Binary String Sorted" · topics: prefix-sums, strings · patterns: prefix-count, split-point
- fair-removal-count (S4, L2): "Removals that Balance Odd and Even Positions" · topics: prefix-sums, arrays · patterns: prefix-sum-by-parity, remove-one-element, split-left-right
- best-and-pair (S4, L2): "Largest Bitwise AND of Any Pair" · topics: bit-manipulation, greedy · patterns: greedy-from-top-bit, candidate-filtering
- set-bits-up-to-n (S4, L2): "Count All One Bits From 1 to N" · topics: bit-manipulation, math · patterns: count-per-bit, cycle-counting
- range-and-of-days (S4, L2): "Bitwise AND of All Numbers From L to R" · topics: bit-manipulation · patterns: common-binary-prefix, range-and
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Queries ko apne kram me sort karke offline jawab de (sweep + Fenwick)
- 'Range me distinct' jaise sawaal last-occurrence trick se kare
- Online vs offline ka faisla constraints aur statement se kare
- Coordinate compression ko BIT ke saath jod kar values par query kare
lesson: about 2,200 words of English and as many of Hinglish; 12 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: values bade, ginti chhoti
 2. concept: Offline: queries ka kram apna
 3. concept: Sweep + BIT: right end se sort
 4. concept: Range me distinct: last occurrence
 5. concept: Values par BIT: compress phir ginti
 6. concept: Online kab zaroori (forced online / XOR-ed queries)
 7. example: Hal kiye udaharan (C++ aur Java)
 8. concept: Dry run: kadam-kadam (visual)
 9. note: C++ aur Java: kya alag hai
10. misconception: Galat-fehmi: 'compression ke baad doori bhi wahi rehti hai'
11. interview: Contest me kaise pehchaanein
12. summary: Saar aur revision card
C++ notes (Hinglish): sort + unique + erase; lower_bound se index.
Java notes (Hinglish): Shuffle karke long[] sort, apna unique, apna lowerBound; HashMap compression bhi theek par dheema.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S10/offline-queries/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

### S10 module 2: Graphs II and trees (`s10-graphs-2`)

#### `lca-and-binary-lifting`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S10 · lca-and-binary-lifting
stage: S10, CP 2: Specialist se Expert (CF 1600-1900)
stage target: CF 1600-1900 (Specialist → Expert) · ICPC regional ke medium sawaal
module: s10-graphs-2 (module 2 of 8 in S10); curriculum title: Graphs II aur trees
placement.module (English, use exactly): Graphs II and trees
chapter: lca-and-binary-lifting (chapter 1 of 8 in this module)
chapter title in the curriculum (Hinglish; write your own English title): LCA aur binary lifting
position base: 0 (the lesson at position 0; its problems at 1-15, easiest first)
problems: 15 = L2 4 (medium) · L3 11 (hard)
problem positions by level: L2 at 1-4 · L3 at 5-15
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1700-2000 (spread evenly; the lower levels in the lower half)
asked in interviews: low · ICPC: yes
prerequisites (chapter slugs): tree-paths-and-lca, trees-as-graphs-cp, sparse-table-and-rmq
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- trolley-visits-listed-stations-any-end (S6, L3): "Shortest Walk Visiting All Listed Tree Nodes" · topics: trees, graphs · patterns: union-of-paths, parent-map, leave-the-longest-way-open
- whistle-relay-from-many-towers (S6, L3): "Farthest Distance from Each Queried Tree Node" · topics: trees, graphs · patterns: tree-diameter-ends, eccentricity, offline-queries
- three-sisters-least-travel-house (S6, L2): "Meeting Node with the Smallest Total Distance to Three" · topics: trees, recursion · patterns: median-of-three, lowest-common-ancestor, tree-distance
- shared-trench-from-any-substation (S6, L3): "Shared Length of Two Tree Paths from One Source" · topics: trees, graphs · patterns: lowest-common-ancestor, binary-lifting, tree-distance
- headworks-site-with-least-relining (S6, L3): "Best Root with the Fewest Edge Metres Reversed" · topics: trees, graphs, dynamic-programming · patterns: rerooting, edge-direction
- longest-test-route-one-old-cable (S6, L2): "Longest Tree Path with at Most One Old Edge" · topics: trees, graphs, dynamic-programming · patterns: tree-dp, tree-diameter
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Binary lifting table se k-th ancestor nikal sakta hai
- LCA O(log n) me aur path length nikal sakta hai
- Path par min/max binary lifting se nikal sakta hai
- Euler tour + RMQ wala LCA jaanta hai
lesson: about 2,500 words of English and as many of Hinglish; 13 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: tree par do nodes ke sawaal
 2. concept: up[k][v]: 2^k-th ancestor
 3. concept: k-th ancestor
 4. concept: LCA: depth barabar, phir saath upar
 5. concept: Distance aur path aggregates
 6. concept: Euler tour + sparse table LCA
 7. concept: Tree par difference array: path add (+u +v −lca −parent(lca))
 8. example: Hal kiye udaharan (C++ aur Java)
 9. concept: Dry run: kadam-kadam (visual)
10. note: C++ aur Java: kya alag hai
11. misconception: Galat-fehmi: 'LOG = 17 hamesha kaafi'
12. interview: Contest me kaise pehchaanein
13. summary: Saar aur revision card
C++ notes (Hinglish): int up[LOG][N] global; DFS recursive chalega (CF stack bada) par line tree par dhyan.
Java notes (Hinglish): int[LOG][n] (LOG pehla) cache ke liye behtar; DFS iterative ya bade stack ka Thread.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S10/lca-and-binary-lifting/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `functional-graphs`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S10 · functional-graphs
stage: S10, CP 2: Specialist se Expert (CF 1600-1900)
stage target: CF 1600-1900 (Specialist → Expert) · ICPC regional ke medium sawaal
module: s10-graphs-2 (module 2 of 8 in S10); curriculum title: Graphs II aur trees
placement.module (English, use exactly): Graphs II and trees
chapter: functional-graphs (chapter 2 of 8 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Functional graphs: har node se ek edge, rho shape aur k kadam
position base: 100 (the lesson at position 100; its problems at 101-106, easiest first)
problems: 6 = L2 2 (medium) · L3 4 (hard)
problem positions by level: L2 at 101-102 · L3 at 103-106
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1700-2000 (spread evenly; the lower levels in the lower half)
asked in interviews: low · ICPC: yes
prerequisites (chapter slugs): permutations-and-cycles, lca-and-binary-lifting
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- two-corridor-runs-before-the-bell (S6, L1): "Count Two-Edge Paths Within a Time Limit" · topics: graphs, sorting, two-pointers · patterns: adjacency-list, sort-each-list, two-pointers
- shutters-that-leave-one-way-out (S6, L1): "Count Degree-One Nodes After Each Edge Flip" · topics: graphs, matrices, simulation · patterns: adjacency-matrix, degree-count, incremental-update
- rooms-busier-than-their-neighbours (S6, L1): "Nodes with Degree Above Their Neighbours' Average" · topics: graphs, arrays · patterns: degree-count, adjacency-list, integer-comparison
- trolley-visits-listed-stations-any-end (S6, L3): "Shortest Walk Visiting All Listed Tree Nodes" · topics: trees, graphs · patterns: union-of-paths, parent-map, leave-the-longest-way-open
- whistle-relay-from-many-towers (S6, L3): "Farthest Distance from Each Queried Tree Node" · topics: trees, graphs · patterns: tree-diameter-ends, eccentricity, offline-queries
- three-sisters-least-travel-house (S6, L2): "Meeting Node with the Smallest Total Distance to Three" · topics: trees, recursion · patterns: median-of-three, lowest-common-ancestor, tree-distance
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Functional graph me cycles aur tails (rho shape) pehchaanna
- Har node ki cycle tak doori aur cycle length nikaalna
- Binary lifting se k kadam baad ka node nikaalna (k 10^18 tak)
- Permutation cycles se functional graph ka rishta batana
lesson: about 2,000 words of English and as many of Hinglish; 11 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: har node se ek hi raasta
 2. concept: Rho shape: tail aur cycle
 3. concept: Cycle dhundhna: rang ya in-degree
 4. concept: k kadam: binary lifting
 5. concept: Permutation cycles se jod
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Galat-fehmi: 'functional graph me ek hi cycle hoti hai'
10. interview: Contest me kaise pehchaanein
11. summary: Saar aur revision card
C++ notes (Hinglish): up[LOG][n] table; k ke liye `long long` aur `__lg`; cycle ke liye 3-colour iterative.
Java notes (Hinglish): Flat int[] up (LOG * n); iterative colour marking; k long me.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S10/functional-graphs/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `mst-advanced`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S10 · mst-advanced
stage: S10, CP 2: Specialist se Expert (CF 1600-1900)
stage target: CF 1600-1900 (Specialist → Expert) · ICPC regional ke medium sawaal
module: s10-graphs-2 (module 2 of 8 in S10); curriculum title: Graphs II aur trees
placement.module (English, use exactly): Graphs II and trees
chapter: mst-advanced (chapter 3 of 8 in this module)
chapter title in the curriculum (Hinglish; write your own English title): MST II: path par max edge, second-best MST, Kruskal reconstruction tree, Borůvka
position base: 200 (the lesson at position 200; its problems at 201-210, easiest first)
problems: 10 = L2 2 (medium) · L3 8 (hard)
problem positions by level: L2 at 201-202 · L3 at 203-210
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1800-2200 (spread evenly; the lower levels in the lower half)
asked in interviews: low · ICPC: yes
prerequisites (chapter slugs): minimum-spanning-tree, lca-and-binary-lifting, binary-trie-xor
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- worst-road-count-on-tanker-route (S6, L3): "Costliest Road on a Tree Path and Its Count" · topics: graphs, trees, union-find · patterns: kruskal, binary-lifting, path-maximum
- smallest-cost-spread-road-plan (S6, L3): "Connect Villages with the Smallest Cost Spread" · topics: graphs, greedy, union-find · patterns: kruskal, sliding-window, dsu
- cheapest-plan-after-every-survey (S6, L2): "Cheapest Village Network After Each New Road" · topics: graphs, greedy, union-find · patterns: incremental-mst, kruskal, dsu
- when-towers-lose-control-room (S6, L3): "When Each Node Loses Its Path to the Root" · topics: dsu, graphs · patterns: disjoint-set-union, offline-reverse, member-lists, deletion-to-insertion
- fest-teams-from-rumours (S6, L3): "Same or Different Teams from Online Rumours" · topics: dsu, math · patterns: disjoint-set-union, parity-dsu, bipartite-online, counting
- students-switching-project-groups (S6, L3): "Merge Groups and Move Single Members Out" · topics: dsu, data-structures · patterns: disjoint-set-union, fresh-node-deletion, component-sizes, component-count
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- MST ke path par max edge binary lifting se nikaalna
- Second-best MST banana
- Kruskal reconstruction tree se 'weight threshold ke andar kaun pahunche' ka jawab dena
- Borůvka se complete graph / XOR weights wala MST banana
- MST kab unique hai, ye jaanchna
lesson: about 2,400 words of English and as many of Hinglish; 12 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: MST ke 1800-2200 wale roop
 2. concept: MST path par max edge (binary lifting)
 3. concept: Second-best MST
 4. concept: Kruskal reconstruction tree: threshold ke andar kaun pahunche
 5. concept: Borůvka: complete graph / XOR weights
 6. concept: MST kab unique
 7. example: Hal kiye udaharan (C++ aur Java)
 8. concept: Dry run: kadam-kadam (visual)
 9. note: C++ aur Java: kya alag hai
10. misconception: Galat-fehmi: 'second-best MST = MST me ek edge badal do, koi bhi'
11. interview: Contest me kaise pehchaanein
12. summary: Saar aur revision card
C++ notes (Hinglish): LCA ke saath max-edge table `mx[k][v]`; KRT me 2n − 1 nodes; Borůvka me har round component ka sabse sasta edge.
Java notes (Hinglish): Flat int[] up aur mx (LOG * n); Borůvka me component id int[], objects nahi.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S10/mst-advanced/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `euler-tour-and-subtree-queries`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S10 · euler-tour-and-subtree-queries
stage: S10, CP 2: Specialist se Expert (CF 1600-1900)
stage target: CF 1600-1900 (Specialist → Expert) · ICPC regional ke medium sawaal
module: s10-graphs-2 (module 2 of 8 in S10); curriculum title: Graphs II aur trees
placement.module (English, use exactly): Graphs II and trees
chapter: euler-tour-and-subtree-queries (chapter 4 of 8 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Euler tour: tree ko array banao, subtree queries
position base: 300 (the lesson at position 300; its problems at 301-312, easiest first)
problems: 12 = L2 3 (medium) · L3 9 (hard)
problem positions by level: L2 at 301-303 · L3 at 304-312
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1700-2000 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): lca-and-binary-lifting, fenwick-tree
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- trolley-visits-listed-stations-any-end (S6, L3): "Shortest Walk Visiting All Listed Tree Nodes" · topics: trees, graphs · patterns: union-of-paths, parent-map, leave-the-longest-way-open
- whistle-relay-from-many-towers (S6, L3): "Farthest Distance from Each Queried Tree Node" · topics: trees, graphs · patterns: tree-diameter-ends, eccentricity, offline-queries
- three-sisters-least-travel-house (S6, L2): "Meeting Node with the Smallest Total Distance to Three" · topics: trees, recursion · patterns: median-of-three, lowest-common-ancestor, tree-distance
- shared-trench-from-any-substation (S6, L3): "Shared Length of Two Tree Paths from One Source" · topics: trees, graphs · patterns: lowest-common-ancestor, binary-lifting, tree-distance
- headworks-site-with-least-relining (S6, L3): "Best Root with the Fewest Edge Metres Reversed" · topics: trees, graphs, dynamic-programming · patterns: rerooting, edge-direction
- longest-test-route-one-old-cable (S6, L2): "Longest Tree Path with at Most One Old Edge" · topics: trees, graphs, dynamic-programming · patterns: tree-dp, tree-diameter
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- tin/tout se subtree ko ek range me badal sakta hai
- Subtree update/query BIT ya segment tree se kar sakta hai
- Root-to-node path queries Euler tour se sambhal sakta hai
- Ancestor check O(1) me kar sakta hai
lesson: about 2,000 words of English and as many of Hinglish; 11 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: subtree = range
 2. concept: tin, tout aur flattening
 3. concept: Subtree sum, subtree add
 4. concept: Ancestor check
 5. concept: Root-to-node path queries (+/- trick)
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Galat-fehmi: 'tin index aur node id same hain'
10. interview: Contest me kaise pehchaanein
11. summary: Saar aur revision card
C++ notes (Hinglish): Ek DFS me tin/tout + order[] array.
Java notes (Hinglish): Iterative DFS me tout set karna (node stack se nikalte waqt) dhyan se; dono roop chapter me.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S10/euler-tour-and-subtree-queries/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `bridges-and-articulation-points`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S10 · bridges-and-articulation-points
stage: S10, CP 2: Specialist se Expert (CF 1600-1900)
stage target: CF 1600-1900 (Specialist → Expert) · ICPC regional ke medium sawaal
module: s10-graphs-2 (module 2 of 8 in S10); curriculum title: Graphs II aur trees
placement.module (English, use exactly): Graphs II and trees
chapter: bridges-and-articulation-points (chapter 5 of 8 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Bridges aur articulation points: low-link se naazuk link
position base: 400 (the lesson at position 400; its problems at 401-407, easiest first)
problems: 7 = L2 2 (medium) · L3 5 (hard)
problem positions by level: L2 at 401-402 · L3 at 403-407
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1700-2000 (spread evenly; the lower levels in the lower half)
asked in interviews: medium · ICPC: yes
prerequisites (chapter slugs): trees-as-graphs-cp, cycles-and-bipartite
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- shared-trench-from-any-substation (S6, L3): "Shared Length of Two Tree Paths from One Source" · topics: trees, graphs · patterns: lowest-common-ancestor, binary-lifting, tree-distance
- headworks-site-with-least-relining (S6, L3): "Best Root with the Fewest Edge Metres Reversed" · topics: trees, graphs, dynamic-programming · patterns: rerooting, edge-direction
- longest-test-route-one-old-cable (S6, L2): "Longest Tree Path with at Most One Old Edge" · topics: trees, graphs, dynamic-programming · patterns: tree-dp, tree-diameter
- close-one-lane-to-end-every-loop (S6, L3): "Remove One Directed Edge to Break All Cycles" · topics: graphs, depth-first-search, topological-sort · patterns: directed-cycle, cycle-extraction, in-degree-peeling
- peon-in-the-room-at-the-exact-minute (S6, L2): "Walk Ending at Node R at Time T" · topics: graphs, breadth-first-search · patterns: bfs-on-states, parity, odd-cycle
- shortest-courier-round-from-the-depot (S6, L2): "Shortest Cycle Through the Start Node" · topics: graphs, breadth-first-search · patterns: shortest-cycle, bfs-branch-labels, undirected-cycle
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- DFS tree me tin aur low nikaal kar bridges dhoondhna
- Articulation points (cut vertices) ki shart samajh kar nikaalna
- 2-edge-connected components aur bridge tree banana
- Multi-edge aur bada input (iterative low-link) sambhalna
lesson: about 2,200 words of English and as many of Hinglish; 12 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: network ke naazuk link aur node
 2. concept: DFS tree, tin aur low
 3. concept: Bridges
 4. concept: Articulation points
 5. concept: 2-edge-connected components aur bridge tree
 6. concept: Iterative low-link: bada stack nahi
 7. example: Hal kiye udaharan (C++ aur Java)
 8. concept: Dry run: kadam-kadam (visual)
 9. note: C++ aur Java: kya alag hai
10. misconception: Galat-fehmi: 'multi-edge me bridge check parent node se'
11. interview: Contest me kaise pehchaanein
12. summary: Saar aur revision card
C++ notes (Hinglish): Multi-edge ke liye parent node nahi, parent edge id skip karo.
Java notes (Hinglish): Recursive low-link 10^5 par StackOverflowError: iterative version (explicit stack) ya bade stack ka Thread (dono diye gaye).
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S10/bridges-and-articulation-points/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `scc-and-condensation`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S10 · scc-and-condensation
stage: S10, CP 2: Specialist se Expert (CF 1600-1900)
stage target: CF 1600-1900 (Specialist → Expert) · ICPC regional ke medium sawaal
module: s10-graphs-2 (module 2 of 8 in S10); curriculum title: Graphs II aur trees
placement.module (English, use exactly): Graphs II and trees
chapter: scc-and-condensation (chapter 6 of 8 in this module)
chapter title in the curriculum (Hinglish; write your own English title): SCC aur condensation DAG: Kosaraju, Tarjan aur DAG par DP
position base: 500 (the lesson at position 500; its problems at 501-508, easiest first)
problems: 8 = L2 2 (medium) · L3 6 (hard)
problem positions by level: L2 at 501-502 · L3 at 503-508
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1800-2100 (spread evenly; the lower levels in the lower half)
asked in interviews: low · ICPC: yes
prerequisites (chapter slugs): topological-sort, bridges-and-articulation-points
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- longest-rule-list-that-works (S6, L3): "Longest Prefix of Rules That Has No Cycle" · topics: graphs, topological-sort, binary-search, heap · patterns: binary-search-on-answer, topological-sort, min-heap
- earliest-and-latest-gate-turn (S6, L3): "Earliest and Latest Position in Any Topological Order" · topics: graphs, topological-sort, bitset · patterns: topological-sort, reachability, bitset
- ant-nest-least-late-room (S6, L3): "Smallest Maximum Lateness with Task Dependencies" · topics: graphs, topological-sort, greedy, heap · patterns: reverse-topological-sort, max-heap, exchange-argument
- close-one-lane-to-end-every-loop (S6, L3): "Remove One Directed Edge to Break All Cycles" · topics: graphs, depth-first-search, topological-sort · patterns: directed-cycle, cycle-extraction, in-degree-peeling
- peon-in-the-room-at-the-exact-minute (S6, L2): "Walk Ending at Node R at Time T" · topics: graphs, breadth-first-search · patterns: bfs-on-states, parity, odd-cycle
- shortest-courier-round-from-the-depot (S6, L2): "Shortest Cycle Through the Start Node" · topics: graphs, breadth-first-search · patterns: shortest-cycle, bfs-branch-labels, undirected-cycle
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Kosaraju (do DFS) se strongly connected components nikaalna
- Tarjan (low-link) se SCC ek DFS me nikaalna
- Condensation DAG bana kar us par DP karna
- Recursion ke bina (ya bade stack ke saath) ye algorithms chalana
lesson: about 2,200 words of English and as many of Hinglish; 11 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: directed graph ka asli dhaancha
 2. concept: SCC: Kosaraju (do DFS)
 3. concept: Tarjan: low-link
 4. concept: Condensation DAG aur DP
 5. concept: Iterative DFS se SCC
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Galat-fehmi: 'SCC ke baad bhi graph me cycle bachti hai'
10. interview: Contest me kaise pehchaanein
11. summary: Saar aur revision card
C++ notes (Hinglish): Kosaraju ke liye ulta graph alag adjacency; iterative DFS ke liye apna stack.
Java notes (Hinglish): Tarjan ka recursive roop 10^5 par StackOverflowError: iterative version ya bade stack ka Thread (dono diye gaye).
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S10/scc-and-condensation/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `shortest-path-tricks`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S10 · shortest-path-tricks
stage: S10, CP 2: Specialist se Expert (CF 1600-1900)
stage target: CF 1600-1900 (Specialist → Expert) · ICPC regional ke medium sawaal
module: s10-graphs-2 (module 2 of 8 in S10); curriculum title: Graphs II aur trees
placement.module (English, use exactly): Graphs II and trees
chapter: shortest-path-tricks (chapter 7 of 8 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Shortest path ke tricks: layered graph, state graph, modelling
position base: 600 (the lesson at position 600; its problems at 601-614, easiest first)
problems: 14 = L2 3 (medium) · L3 11 (hard)
problem positions by level: L2 at 601-603 · L3 at 604-614
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1700-2100 (spread evenly; the lower levels in the lower half)
asked in interviews: low · ICPC: yes
prerequisites (chapter slugs): bfs-shortest-paths-and-states, dijkstra
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- roll-the-treasure-box-lid-up (S6, L3): "Fewest Cube Rolls Keeping the Lid Off the Floor" · topics: graphs, bfs, simulation · patterns: state-graph-bfs, orientation-state
- ferry-companies-two-friends-meet (S6, L3): "Meeting Island for Two Friends by Ferry Company" · topics: graphs, bfs · patterns: virtual-nodes, two-source-bfs
- treasure-walk-far-from-the-guards (S6, L3): "Safest Grid Walk Within a Step Limit" · topics: graphs, bfs, binary-search · patterns: multi-source-bfs, binary-search-on-answer
- keep-shortest-roads-cheapest-upkeep (S6, L3): "Cheapest Roads That Keep All Shortest Distances" · topics: graphs, shortest-path, greedy · patterns: dijkstra, shortest-path-dag
- smallest-toll-cap-within-deadline (S6, L3): "Smallest Toll Limit That Meets a Deadline" · topics: graphs, shortest-path, binary-search · patterns: binary-search-on-answer, dijkstra
- full-tank-only-truck-fuel (S6, L3): "Cheapest Trip When Pumps Only Fill the Tank Full" · topics: graphs, shortest-path, heap · patterns: dijkstra, state-graph, fuel-state
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- State badha kar (node, k coupons) Dijkstra chala sakta hai
- Virtual nodes se bahut saare edges kam kar sakta hai
- Shortest path DAG aur 'kaunse edges kisi shortest path par hain' nikal sakta hai
- Binary search + shortest path ka combination laga sakta hai
lesson: about 2,500 words of English and as many of Hinglish; 13 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: 1800+ me graph banana hi asli kaam
 2. concept: Layered graph: (node, state)
 3. concept: Virtual/super nodes
 4. concept: Shortest path DAG aur shortest paths ki ginti
 5. concept: Reverse graph se 'sabse paas X'
 6. concept: Binary search on answer + Dijkstra
 7. concept: Complement graph par BFS: unvisited set se O(n + m)
 8. example: Hal kiye udaharan (C++ aur Java)
 9. concept: Dry run: kadam-kadam (visual)
10. note: C++ aur Java: kya alag hai
11. misconception: Galat-fehmi: 'state badhane se hamesha TLE'
12. interview: Contest me kaise pehchaanein
13. summary: Saar aur revision card
C++ notes (Hinglish): dist ko vector<array<ll, K>> ya flat vector me (node * K + k).
Java notes (Hinglish): Flat long[] dist (node * K + k); PQ me (dist, state) ko long me pack karna mushkil ho to apna heap.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S10/shortest-path-tricks/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `tree-dp-and-rerooting`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S10 · tree-dp-and-rerooting
stage: S10, CP 2: Specialist se Expert (CF 1600-1900)
stage target: CF 1600-1900 (Specialist → Expert) · ICPC regional ke medium sawaal
module: s10-graphs-2 (module 2 of 8 in S10); curriculum title: Graphs II aur trees
placement.module (English, use exactly): Graphs II and trees
chapter: tree-dp-and-rerooting (chapter 8 of 8 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Tree DP aur rerooting
position base: 700 (the lesson at position 700; its problems at 701-714, easiest first)
problems: 14 = L2 3 (medium) · L3 11 (hard)
problem positions by level: L2 at 701-703 · L3 at 704-714
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1700-2100 (spread evenly; the lower levels in the lower half)
asked in interviews: medium · ICPC: yes
prerequisites (chapter slugs): dp-on-trees-intro, trees-as-graphs-cp
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- pottery-channels-one-free-reversal (S7, L3): "Best Tree Root to Reverse Edges with One Free" · topics: trees, dynamic-programming · patterns: rerooting, subtree-dp
- theatre-aisle-guards-marked-spots (S7, L3): "Cheapest Guards to Watch Marked Tree Nodes" · topics: trees, dynamic-programming · patterns: tree-dp, dominating-set, state-per-node
- single-summit-trek-most-camps (S7, L3): "Longest Tree Path That Rises Then Falls" · topics: trees, dynamic-programming · patterns: tree-dp, diameter, state-per-node
- shared-trench-from-any-substation (S6, L3): "Shared Length of Two Tree Paths from One Source" · topics: trees, graphs · patterns: lowest-common-ancestor, binary-lifting, tree-distance
- headworks-site-with-least-relining (S6, L3): "Best Root with the Fewest Edge Metres Reversed" · topics: trees, graphs, dynamic-programming · patterns: rerooting, edge-direction
- longest-test-route-one-old-cable (S6, L2): "Longest Tree Path with at Most One Old Edge" · topics: trees, graphs, dynamic-programming · patterns: tree-dp, tree-diameter
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Subtree DP (dp[v] bachchon se) likh sakta hai
- Independent set, matching jaise 'lo ya na lo' tree DP kar sakta hai
- Rerooting se har node ko root maan kar jawab O(n) me de sakta hai
- Tree knapsack ka O(n²) merge bound samjha sakta hai
lesson: about 2,500 words of English and as many of Hinglish; 12 sections; 4 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: CF 1700-2100 ka favourite
 2. concept: dp[v] = f(children)
 3. concept: Lo ya na lo: independent set
 4. concept: Rerooting: in-dp aur out-dp
 5. concept: Tree knapsack aur size merging
 6. concept: Iterative tree DP (BFS order ulta)
 7. example: Hal kiye udaharan (C++ aur Java)
 8. concept: Dry run: kadam-kadam (visual)
 9. note: C++ aur Java: kya alag hai
10. misconception: Galat-fehmi: 'rerooting = har root se alag DFS'
11. interview: Interview aur contest me kaise aata hai
12. summary: Saar aur revision card
C++ notes (Hinglish): Rerooting me prefix/suffix of children; recursive DFS line tree par dhyan.
Java notes (Hinglish): BFS order ulta chala kar bottom-up, phir seedha chala kar top-down (bina recursion ke).
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S10/tree-dp-and-rerooting/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

### S10 module 3: DP II (`s10-dp-2`)

#### `dp-optimizations-intro`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S10 · dp-optimizations-intro
stage: S10, CP 2: Specialist se Expert (CF 1600-1900)
stage target: CF 1600-1900 (Specialist → Expert) · ICPC regional ke medium sawaal
module: s10-dp-2 (module 3 of 8 in S10); curriculum title: DP II
placement.module (English, use exactly): DP II
chapter: dp-optimizations-intro (chapter 1 of 6 in this module)
chapter title in the curriculum (Hinglish; write your own English title): DP tez karna: prefix sums, monotonic queue, binary search, state kam karna
position base: 0 (the lesson at position 0; its problems at 1-10, easiest first)
problems: 10 = L2 3 (medium) · L3 7 (hard)
problem positions by level: L2 at 1-3 · L3 at 4-10
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1700-2000 (spread evenly; the lower levels in the lower half)
asked in interviews: medium · ICPC: yes
prerequisites (chapter slugs): dp-lis, monotonic-deque, prefix-sums
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- longest-shelf-of-pots-with-least-glaze (S7, L3): "Longest Increasing Subsequence with the Least Total Cost" · topics: dynamic-programming, fenwick-tree, binary-search · patterns: longest-increasing-subsequence, fenwick-max-pair, two-key-dp
- raise-the-railing-keeping-fixed-posts (S7, L3): "Fewest Changes to Make an Array Rise by g" · topics: dynamic-programming, binary-search, arrays · patterns: longest-non-decreasing-subsequence, value-minus-index, forced-elements
- campsite-hops-within-a-gain-range (S7, L3): "Longest Subsequence with Steps in a Given Range" · topics: dynamic-programming, segment-tree, binary-search · patterns: longest-increasing-subsequence, range-max-over-values, coordinate-compression
- flattest-fest-stage-plot (S5, L3): "Smallest Max Minus Min in a Fixed Rectangle" · topics: deque, arrays, matrix · patterns: monotonic-deque, sliding-window-maximum, sliding-window-minimum
- mela-stall-hops (S5, L3): "Best Path of Picks with Gap at Most K" · topics: deque, arrays, dynamic-programming · patterns: monotonic-deque, deque-dp-optimization, sliding-window-maximum
- shortest-profit-streak (S5, L3): "Shortest Subarray with Sum at Least K" · topics: deque, arrays, prefix-sums · patterns: monotonic-deque, prefix-sums, window-with-condition, two-pointers
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Range-sum transition prefix se O(1) kare
- Window max se `dp[i] = max(dp[j]) + c` tez kare
- Faltu state hata kar dimension ghataye
- Binary search ke saath DP (weighted jobs) kare
lesson: about 2,450 words of English and as many of Hinglish; 14 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori: kahan kaam aata hai
 2. concept: Bottleneck: transition
 3. concept: Prefix sums
 4. concept: Monotonic deque
 5. concept: Binary search ke saath (weighted intervals)
 6. concept: State ghataana
 7. concept: Aage: CHT, D&C (S11)
 8. concept: Bounded knapsack: binary splitting aur monotone queue
 9. example: Hal kiye udaharan (C++ aur Java)
10. concept: Dry run: kadam-kadam (visual)
11. note: C++ aur Java: kya alag hai
12. misconception: Aam galtiyan aur galat-fehmiyan
13. interview: Interview aur contest me kaise aata hai
14. summary: Saar aur revision card
C++ notes (Hinglish): Jobs ko end se sort + `upper_bound`; deque optimization.
Java notes (Hinglish): `Arrays.sort(int[][])` end se; binary search apna.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S10/dp-optimizations-intro/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `bitmask-dp`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S10 · bitmask-dp
stage: S10, CP 2: Specialist se Expert (CF 1600-1900)
stage target: CF 1600-1900 (Specialist → Expert) · ICPC regional ke medium sawaal
module: s10-dp-2 (module 3 of 8 in S10); curriculum title: DP II
placement.module (English, use exactly): DP II
chapter: bitmask-dp (chapter 2 of 6 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Bitmask DP: assignment, TSP jaisa, subsets par DP
position base: 100 (the lesson at position 100; its problems at 101-114, easiest first)
problems: 14 = L2 3 (medium) · L3 11 (hard)
problem positions by level: L2 at 101-103 · L3 at 104-114
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1800-2100 (spread evenly; the lower levels in the lower half)
asked in interviews: medium · ICPC: yes
prerequisites (chapter slugs): dp-bitmask-intro, bitwise-problem-patterns
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- wedding-cards-two-cousins (S7, L3): "Split Houses Between Two Riders to Finish Early" · topics: bit-manipulation, dynamic-programming, graphs · patterns: bitmask-dp, two-route-split
- exam-days-hall-rent-longest (S7, L3): "Schedule Clashing Exams with the Least Hall Rent" · topics: bit-manipulation, dynamic-programming · patterns: bitmask-dp, submask-partition
- fishing-boats-in-queue-crates (S7, L3): "Fewest Queued Boats Needed to Carry All Crates" · topics: bit-manipulation, dynamic-programming, greedy · patterns: bitmask-dp, best-pair-state
- farm-machines-and-their-attachments (S7, L3): "Knapsack Where Add-ons Need Their Main Item" · topics: dynamic-programming, arrays · patterns: knapsack-01, dependent-items
- mela-profit-if-one-vendor-leaves (S7, L3): "Knapsack Answer with Each Item Removed in Turn" · topics: dynamic-programming, arrays · patterns: knapsack-01, prefix-suffix-dp
- two-suitcases-for-the-trip-home (S7, L2): "Knapsack with Two Bags" · topics: dynamic-programming, arrays · patterns: knapsack-01, two-bags
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Subset ko mask bana kar dp[mask] likh sakta hai
- TSP jaisa dp[mask][last] O(2^n · n²) me kar sakta hai
- Submasks ghumana (O(3^n)) aur uska proof jaanta hai
- Constraints (n ≤ 20) se bitmask DP pehchaan sakta hai
lesson: about 2,400 words of English and as many of Hinglish; 12 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: n ≤ 20 ka ishaara
 2. concept: Mask = set
 3. concept: dp[mask]: assignment jaisa
 4. concept: dp[mask][last]: TSP
 5. concept: Submask enumeration aur 3^n
 6. concept: Memory aur kram
 7. example: Hal kiye udaharan (C++ aur Java)
 8. concept: Dry run: kadam-kadam (visual)
 9. note: C++ aur Java: kya alag hai
10. misconception: Galat-fehmi: 'n = 25 par bhi 2^n · n² chalega'
11. interview: Interview aur contest me kaise aata hai
12. summary: Saar aur revision card
C++ notes (Hinglish): dp[1 << 20] int = 4 MB theek; dp[1<<20][20] = 80 MB, limit dekho; __builtin_ctz se bits ghumao.
Java notes (Hinglish): int[1 << 20][20] = 1M chhote arrays (bhaari): flat int[(1 << 20) * 20] behtar.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S10/bitmask-dp/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `bitset-optimization`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S10 · bitset-optimization
stage: S10, CP 2: Specialist se Expert (CF 1600-1900)
stage target: CF 1600-1900 (Specialist → Expert) · ICPC regional ke medium sawaal
module: s10-dp-2 (module 3 of 8 in S10); curriculum title: DP II
placement.module (English, use exactly): DP II
chapter: bitset-optimization (chapter 3 of 6 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Bitset optimization: n³/64 aur n²/64
position base: 200 (the lesson at position 200; its problems at 201-209, easiest first)
problems: 9 = L2 2 (medium) · L3 7 (hard)
problem positions by level: L2 at 201-202 · L3 at 203-209
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1800-2200 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): dp-subset-sum, bitmask-dp, graph-representation
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- three-mela-handcarts-fairest-loads (S7, L3): "Split Weights into Three Groups as Evenly as Possible" · topics: dynamic-programming, arrays · patterns: subset-sum, two-dimensional-reachability, partition, bitset
- farm-pump-skip-neighbour-fields (S7, L2): "Largest Sum at Most t Without Adjacent Elements" · topics: dynamic-programming, arrays · patterns: subset-sum, no-adjacent, bitset
- laddoo-boxes-fewest-packets-leftover (S7, L2): "Fewest Packets That Leave Remainder r" · topics: dynamic-programming, arrays, math · patterns: subset-sum, remainder-dp, fewest-items
- two-corridor-runs-before-the-bell (S6, L1): "Count Two-Edge Paths Within a Time Limit" · topics: graphs, sorting, two-pointers · patterns: adjacency-list, sort-each-list, two-pointers
- shutters-that-leave-one-way-out (S6, L1): "Count Degree-One Nodes After Each Edge Flip" · topics: graphs, matrices, simulation · patterns: adjacency-matrix, degree-count, incremental-update
- rooms-busier-than-their-neighbours (S6, L1): "Nodes with Degree Above Their Neighbours' Average" · topics: graphs, arrays · patterns: degree-count, adjacency-list, integer-comparison
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- n³/64 ka hisaab laga kar bataana ki bitset kab bachayega
- Subset sum / knapsack bitset shift-OR se karna
- DAG reachability aur transitive closure bitset se karna
- Common neighbours aur triangles ginna
- Java me long[] words se apna shiftable bitset likhna
lesson: about 2,200 words of English and as many of Hinglish; 12 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: 64 guna tez, bina naye algorithm ke
 2. concept: n³/64 ka hisaab
 3. concept: Subset sum / knapsack bitset se
 4. concept: DAG reachability aur transitive closure
 5. concept: Common neighbours aur triangles
 6. concept: GF(2) elimination ka pointer (S11)
 7. example: Hal kiye udaharan (C++ aur Java)
 8. concept: Dry run: kadam-kadam (visual)
 9. note: C++ aur Java: kya alag hai
10. misconception: Galat-fehmi: 'bitset se complexity badal jaati hai'
11. interview: Contest me kaise pehchaanein
12. summary: Saar aur revision card
C++ notes (Hinglish): `bitset<N>` (N compile-time: template se ya bada fixed N), `_Find_first`/`_Find_next`, `count()`; shift O(N/64).
Java notes (Hinglish): `long[]` words: shift ko (words, bits) me todo; `Long.bitCount`, `Long.numberOfTrailingZeros`; `java.util.BitSet` me shift nahi, isliye apna.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S10/bitset-optimization/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `digit-dp`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S10 · digit-dp
stage: S10, CP 2: Specialist se Expert (CF 1600-1900)
stage target: CF 1600-1900 (Specialist → Expert) · ICPC regional ke medium sawaal
module: s10-dp-2 (module 3 of 8 in S10); curriculum title: DP II
placement.module (English, use exactly): DP II
chapter: digit-dp (chapter 4 of 6 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Digit DP: 1 se N tak shart wale numbers ginna
position base: 300 (the lesson at position 300; its problems at 301-314, easiest first)
problems: 14 = L2 3 (medium) · L3 11 (hard)
problem positions by level: L2 at 301-303 · L3 at 304-314
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1800-2100 (spread evenly; the lower levels in the lower half)
asked in interviews: low · ICPC: yes
prerequisites (chapter slugs): dp-counting-and-dags
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- theatre-show-jobs-no-chain-skips (S7, L3): "Jobs That Lie on Every Longest Chain" · topics: dynamic-programming, graphs, topological-sort · patterns: dag-longest-path, critical-path, sweep
- binding-volumes-never-thinner (S7, L3): "Count Splits into Blocks with Non-Decreasing Sums" · topics: dynamic-programming, prefix-sums, two-pointers · patterns: partition-dp, prefix-sum-dp, two-pointers, counting-dp
- bridge-walk-no-two-steep-legs (S7, L3): "Shortest Routes Without Two Steep Legs Together" · topics: dynamic-programming, graphs, shortest-paths · patterns: dag-dp, state-expansion, counting-paths, topological-order
- two-processions-separate-roads (S7, L3): "Two Non-Overlapping Grid Paths with Maximum Total" · topics: dynamic-programming, matrices · patterns: grid-dp, two-walkers-state, anti-diagonal-states
- pantry-aisles-short-walk (S7, L3): "Maximum Path Sum with Limited Vertical Moves" · topics: dynamic-programming, sliding-window · patterns: grid-dp, monotonic-deque, prefix-sums
- two-pickers-on-one-tape (S7, L2): "Two Grid Walkers Who Must Keep Their Distance" · topics: dynamic-programming, matrices · patterns: grid-dp, two-walkers-state
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- [L, R] me shart wale numbers f(R) - f(L-1) se gin sakta hai
- tight aur started (leading zero) flags ke saath state bana sakta hai
- Memoization se digit DP likh sakta hai (N ko string maan kar)
- Digit sum, k se divisible jaisi conditions daal sakta hai
lesson: about 2,200 words of English and as many of Hinglish; 11 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: 10^18 tak ginti
 2. concept: f(R) - f(L-1)
 3. concept: State: position, tight, extra
 4. concept: Leading zeros
 5. concept: Memo kab reset karein
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Galat-fehmi: 'tight ko memo me daalna zaroori hai'
10. interview: Contest me kaise pehchaanein
11. summary: Saar aur revision card
C++ notes (Hinglish): L - 1 jab L = 0 ho; number ko to_string se digits me.
Java notes (Hinglish): Long.toString(n).toCharArray(); memo long[][] ko -1 se fill, har bound ke liye naya.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S10/digit-dp/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `dp-with-data-structures`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S10 · dp-with-data-structures
stage: S10, CP 2: Specialist se Expert (CF 1600-1900)
stage target: CF 1600-1900 (Specialist → Expert) · ICPC regional ke medium sawaal
module: s10-dp-2 (module 3 of 8 in S10); curriculum title: DP II
placement.module (English, use exactly): DP II
chapter: dp-with-data-structures (chapter 5 of 6 in this module)
chapter title in the curriculum (Hinglish; write your own English title): DP + data structures: segment tree/BIT se transition
position base: 400 (the lesson at position 400; its problems at 401-414, easiest first)
problems: 14 = L2 3 (medium) · L3 11 (hard)
problem positions by level: L2 at 401-403 · L3 at 404-414
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1800-2200 (spread evenly; the lower levels in the lower half)
asked in interviews: low · ICPC: yes
prerequisites (chapter slugs): dp-optimizations-intro, segment-tree-basics
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- longest-shelf-of-pots-with-least-glaze (S7, L3): "Longest Increasing Subsequence with the Least Total Cost" · topics: dynamic-programming, fenwick-tree, binary-search · patterns: longest-increasing-subsequence, fenwick-max-pair, two-key-dp
- raise-the-railing-keeping-fixed-posts (S7, L3): "Fewest Changes to Make an Array Rise by g" · topics: dynamic-programming, binary-search, arrays · patterns: longest-non-decreasing-subsequence, value-minus-index, forced-elements
- campsite-hops-within-a-gain-range (S7, L3): "Longest Subsequence with Steps in a Given Range" · topics: dynamic-programming, segment-tree, binary-search · patterns: longest-increasing-subsequence, range-max-over-values, coordinate-compression
- flattest-fest-stage-plot (S5, L3): "Smallest Max Minus Min in a Fixed Rectangle" · topics: deque, arrays, matrix · patterns: monotonic-deque, sliding-window-maximum, sliding-window-minimum
- mela-stall-hops (S5, L3): "Best Path of Picks with Gap at Most K" · topics: deque, arrays, dynamic-programming · patterns: monotonic-deque, deque-dp-optimization, sliding-window-maximum
- shortest-profit-streak (S5, L3): "Shortest Subarray with Sum at Least K" · topics: deque, arrays, prefix-sums · patterns: monotonic-deque, prefix-sums, window-with-condition, two-pointers
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- DP transition ko prefix sums se O(1) kar sakta hai
- dp[i] = min over range ko segment tree/BIT se O(log n) kar sakta hai
- Sliding window DP ko monotonic deque se kar sakta hai
- LIS jaise sawaal BIT se (ginti ke saath) kar sakta hai
lesson: about 2,400 words of English and as many of Hinglish; 11 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: O(n²) DP ko O(n log n)
 2. concept: Prefix sum transitions
 3. concept: Range min/max transitions: segment tree
 4. concept: Monotonic deque DP
 5. concept: LIS ki ginti BIT se
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Galat-fehmi: 'har DP optimization CHT hai'
10. interview: Contest me kaise pehchaanein
11. summary: Saar aur revision card
C++ notes (Hinglish): Segment tree template ko DP ke saath reuse; long long INF.
Java notes (Hinglish): long[] segment tree; Long.MAX_VALUE / 4 INF taaki jod overflow na ho.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S10/dp-with-data-structures/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `probability-and-expected-value`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S10 · probability-and-expected-value
stage: S10, CP 2: Specialist se Expert (CF 1600-1900)
stage target: CF 1600-1900 (Specialist → Expert) · ICPC regional ke medium sawaal
module: s10-dp-2 (module 3 of 8 in S10); curriculum title: DP II
placement.module (English, use exactly): DP II
chapter: probability-and-expected-value (chapter 6 of 6 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Probability aur expected value (linearity, DP on expectation)
position base: 500 (the lesson at position 500; its problems at 501-513, easiest first)
problems: 13 = L2 3 (medium) · L3 10 (hard)
problem positions by level: L2 at 501-503 · L3 at 504-513
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1700-2100 (spread evenly; the lower levels in the lower half)
asked in interviews: low · ICPC: yes
prerequisites (chapter slugs): combinatorics-basics, dp-counting-and-dags
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- theatre-show-jobs-no-chain-skips (S7, L3): "Jobs That Lie on Every Longest Chain" · topics: dynamic-programming, graphs, topological-sort · patterns: dag-longest-path, critical-path, sweep
- binding-volumes-never-thinner (S7, L3): "Count Splits into Blocks with Non-Decreasing Sums" · topics: dynamic-programming, prefix-sums, two-pointers · patterns: partition-dp, prefix-sum-dp, two-pointers, counting-dp
- bridge-walk-no-two-steep-legs (S7, L3): "Shortest Routes Without Two Steep Legs Together" · topics: dynamic-programming, graphs, shortest-paths · patterns: dag-dp, state-expansion, counting-paths, topological-order
- two-processions-separate-roads (S7, L3): "Two Non-Overlapping Grid Paths with Maximum Total" · topics: dynamic-programming, matrices · patterns: grid-dp, two-walkers-state, anti-diagonal-states
- pantry-aisles-short-walk (S7, L3): "Maximum Path Sum with Limited Vertical Moves" · topics: dynamic-programming, sliding-window · patterns: grid-dp, monotonic-deque, prefix-sums
- two-pickers-on-one-tape (S7, L2): "Two Grid Walkers Who Must Keep Their Distance" · topics: dynamic-programming, matrices · patterns: grid-dp, two-walkers-state
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Linearity of expectation se mushkil EV aasaan kar sakta hai
- Probability ko p · q^(-1) mod M roop me de sakta hai
- EV DP (aakhir se shuru) likh sakta hai
- Geometric distribution (pehli safalta tak) ka expected value nikal sakta hai
- States jo wapas aate hain (cycle wale EV) pehchaanna: equations ka system banta hai, hal S11 `linear-algebra-for-cp` me
lesson: about 2,400 words of English and as many of Hinglish; 12 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: CF 1700+ me aksar
 2. concept: Probability ki basics
 3. concept: Expected value aur linearity
 4. concept: Indicator variables
 5. concept: EV DP: end se shuru
 6. concept: Modular probability
 7. example: Hal kiye udaharan (C++ aur Java)
 8. concept: Dry run: kadam-kadam (visual)
 9. note: C++ aur Java: kya alag hai
10. misconception: Galat-fehmi: 'E[XY] = E[X]·E[Y] hamesha'
11. interview: Contest me kaise pehchaanein
12. summary: Saar aur revision card
C++ notes (Hinglish): Floating answer ke liye long double aur setprecision(10).
Java notes (Hinglish): double hi hai: subtraction se precision kam hoti hai, formula aisa chuno jo ghata kam kare; printf("%.10f").
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S10/probability-and-expected-value/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

### S10 module 4: Strings II (`s10-strings-2`)

#### `string-hashing`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S10 · string-hashing
stage: S10, CP 2: Specialist se Expert (CF 1600-1900)
stage target: CF 1600-1900 (Specialist → Expert) · ICPC regional ke medium sawaal
module: s10-strings-2 (module 4 of 8 in S10); curriculum title: Strings II
placement.module (English, use exactly): Strings II
chapter: string-hashing (chapter 1 of 3 in this module)
chapter title in the curriculum (Hinglish; write your own English title): String hashing: polynomial hash, do mod, anti-hash
position base: 0 (the lesson at position 0; its problems at 1-14, easiest first)
problems: 14 = L2 4 (medium) · L3 10 (hard)
problem positions by level: L2 at 1-4 · L3 at 5-14
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1700-2100 (spread evenly; the lower levels in the lower half)
asked in interviews: low · ICPC: yes
prerequisites (chapter slugs): hashing-pitfalls, modular-arithmetic-and-fast-power
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- duplicate-segments-count (S4, L2): "Count Pairs of Identical Line Segments" · topics: hashing, hash-maps · patterns: composite-key, normalised-form, count-pairs
- window-distinct-anti-hash (S4, L2): "Count Distinct Numbers in Every Window" · topics: hashing, hash-maps, sliding-window · patterns: window-count-map, anti-hash
- pair-sum-count-anti-hash (S4, L2): "Count Pairs with Sum K, Safe from Hash Attacks" · topics: hashing, hash-maps · patterns: pair-counting, complement-lookup, anti-hash
- stretch-product-queries-mod (S4, L2): "Range Product Queries Modulo a Prime" · topics: modular-arithmetic, prefix-sums, math · patterns: prefix-products, modular-inverse, range-queries
- divisor-sum-from-factorization (S4, L2): "Count and Sum of Divisors from Prime Factors" · topics: modular-arithmetic, number-theory, math · patterns: modular-inverse, geometric-series-mod, fast-power
- repeated-squaring-steps (S4, L2): "Value After K Rounds of Squaring Modulo a Prime" · topics: modular-arithmetic, math · patterns: fast-power, fermat-exponent-reduction
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Polynomial rolling hash se substring compare O(1) me kar sakta hai
- Double hash ya mod 2^61-1 se collision ka khatra kam kar sakta hai
- Hash + binary search se LCP aur longest repeated substring nikal sakta hai
- Anti-hash tests (fixed base, 2^64 overflow) se bach sakta hai
lesson: about 2,500 words of English and as many of Hinglish; 13 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: string compare O(n) se O(1)
 2. concept: Polynomial hash aur prefix hashes
 3. concept: Substring hash
 4. concept: Collision aur birthday paradox
 5. concept: Double hash, random base, mod 2^61-1
 6. concept: Hash + binary search
 7. concept: 2D hashing: grid me pattern
 8. example: Hal kiye udaharan (C++ aur Java)
 9. concept: Dry run: kadam-kadam (visual)
10. note: C++ aur Java: kya alag hai
11. misconception: Galat-fehmi: 'unsigned overflow (mod 2^64) safe hai'
12. interview: Contest me kaise pehchaanein
13. summary: Saar aur revision card
C++ notes (Hinglish): mod 2^61-1 ke liye __int128 multiply; random base mt19937 se.
Java notes (Hinglish): Math.multiplyHigh (Java 9+) se 2^61-1 wala mulmod, ya do alag ~10^9 mod (long me safe); random base.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S10/string-hashing/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `kmp-and-z-function`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S10 · kmp-and-z-function
stage: S10, CP 2: Specialist se Expert (CF 1600-1900)
stage target: CF 1600-1900 (Specialist → Expert) · ICPC regional ke medium sawaal
module: s10-strings-2 (module 4 of 8 in S10); curriculum title: Strings II
placement.module (English, use exactly): Strings II
chapter: kmp-and-z-function (chapter 2 of 3 in this module)
chapter title in the curriculum (Hinglish; write your own English title): KMP (prefix function) aur Z-function
position base: 100 (the lesson at position 100; its problems at 101-114, easiest first)
problems: 14 = L2 4 (medium) · L3 10 (hard)
problem positions by level: L2 at 101-104 · L3 at 105-114
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1700-2100 (spread evenly; the lower levels in the lower half)
asked in interviews: medium · ICPC: yes
prerequisites (chapter slugs): string-hashing
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- duplicate-segments-count (S4, L2): "Count Pairs of Identical Line Segments" · topics: hashing, hash-maps · patterns: composite-key, normalised-form, count-pairs
- window-distinct-anti-hash (S4, L2): "Count Distinct Numbers in Every Window" · topics: hashing, hash-maps, sliding-window · patterns: window-count-map, anti-hash
- pair-sum-count-anti-hash (S4, L2): "Count Pairs with Sum K, Safe from Hash Attacks" · topics: hashing, hash-maps · patterns: pair-counting, complement-lookup, anti-hash
- stretch-product-queries-mod (S4, L2): "Range Product Queries Modulo a Prime" · topics: modular-arithmetic, prefix-sums, math · patterns: prefix-products, modular-inverse, range-queries
- divisor-sum-from-factorization (S4, L2): "Count and Sum of Divisors from Prime Factors" · topics: modular-arithmetic, number-theory, math · patterns: modular-inverse, geometric-series-mod, fast-power
- repeated-squaring-steps (S4, L2): "Value After K Rounds of Squaring Modulo a Prime" · topics: modular-arithmetic, math · patterns: fast-power, fermat-exponent-reduction
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Prefix function O(n) me bana kar pattern matching kar sakta hai
- Z-function bana kar matches aur periods nikal sakta hai
- String ka sabse chhota period aur borders nikal sakta hai
- KMP automaton ki jhalak (strings par DP) samajhta hai
lesson: about 2,500 words of English and as many of Hinglish; 13 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: hash ke bina pakka matching
 2. concept: Prefix function ka matlab
 3. concept: O(n) build: amortized kyun
 4. concept: Pattern matching: p + '#' + t
 5. concept: Z-function
 6. concept: Period aur borders
 7. concept: KMP automaton ki jhalak
 8. example: Hal kiye udaharan (C++ aur Java)
 9. concept: Dry run: kadam-kadam (visual)
10. note: C++ aur Java: kya alag hai
11. misconception: Galat-fehmi: 'pi[i] = i tak sabse lamba palindrome'
12. interview: Interview aur contest me kaise aata hai
13. summary: Saar aur revision card
C++ notes (Hinglish): vector<int> pi(n); string concat p + '#' + t ki jagah do loops bhi.
Java notes (Hinglish): char[] par kaam; p + "#" + t ek baar banana theek, loop me nahi.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S10/kmp-and-z-function/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `manacher-and-palindromes`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S10 · manacher-and-palindromes
stage: S10, CP 2: Specialist se Expert (CF 1600-1900)
stage target: CF 1600-1900 (Specialist → Expert) · ICPC regional ke medium sawaal
module: s10-strings-2 (module 4 of 8 in S10); curriculum title: Strings II
placement.module (English, use exactly): Strings II
chapter: manacher-and-palindromes (chapter 3 of 3 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Manacher aur palindromes
position base: 200 (the lesson at position 200; its problems at 201-211, easiest first)
problems: 11 = L2 3 (medium) · L3 8 (hard)
problem positions by level: L2 at 201-203 · L3 at 204-211
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1800-2100 (spread evenly; the lower levels in the lower half)
asked in interviews: medium · ICPC: yes
prerequisites (chapter slugs): kmp-and-z-function
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- duplicate-segments-count (S4, L2): "Count Pairs of Identical Line Segments" · topics: hashing, hash-maps · patterns: composite-key, normalised-form, count-pairs
- window-distinct-anti-hash (S4, L2): "Count Distinct Numbers in Every Window" · topics: hashing, hash-maps, sliding-window · patterns: window-count-map, anti-hash
- pair-sum-count-anti-hash (S4, L2): "Count Pairs with Sum K, Safe from Hash Attacks" · topics: hashing, hash-maps · patterns: pair-counting, complement-lookup, anti-hash
- stretch-product-queries-mod (S4, L2): "Range Product Queries Modulo a Prime" · topics: modular-arithmetic, prefix-sums, math · patterns: prefix-products, modular-inverse, range-queries
- divisor-sum-from-factorization (S4, L2): "Count and Sum of Divisors from Prime Factors" · topics: modular-arithmetic, number-theory, math · patterns: modular-inverse, geometric-series-mod, fast-power
- repeated-squaring-steps (S4, L2): "Value After K Rounds of Squaring Modulo a Prime" · topics: modular-arithmetic, math · patterns: fast-power, fermat-exponent-reduction
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Manacher se har center ka palindrome radius O(n) me nikal sakta hai
- Odd/even palindromes ko ek saath (separator trick) sambhal sakta hai
- Palindromic substrings ki ginti kar sakta hai
- Hash + binary search wala vikalp jaanta hai
lesson: about 2,000 words of English and as many of Hinglish; 11 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: palindromes CF me baar-baar
 2. concept: Center expand O(n²)
 3. concept: Manacher ka idea: mirror
 4. concept: Separator trick
 5. concept: Applications: ginti, sabse lamba
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Galat-fehmi: 'even palindromes ke liye alag algorithm chahiye'
10. interview: Interview aur contest me kaise aata hai
11. summary: Saar aur revision card
C++ notes (Hinglish): Separator ke saath string 2n+1; ginti long long me.
Java notes (Hinglish): char[] t = new char[2 * n + 1]; ginti long me.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S10/manacher-and-palindromes/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

### S10 module 5: Maths III and geometry I (`s10-math-3`)

#### `extended-euclid-and-crt`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S10 · extended-euclid-and-crt
stage: S10, CP 2: Specialist se Expert (CF 1600-1900)
stage target: CF 1600-1900 (Specialist → Expert) · ICPC regional ke medium sawaal
module: s10-math-3 (module 5 of 8 in S10); curriculum title: Maths III aur geometry I
placement.module (English, use exactly): Maths III and geometry I
chapter: extended-euclid-and-crt (chapter 1 of 7 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Number theory III: extended Euclid, Diophantine aur CRT
position base: 0 (the lesson at position 0; its problems at 1-13, easiest first)
problems: 13 = L2 3 (medium) · L3 10 (hard)
problem positions by level: L2 at 1-3 · L3 at 4-13
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1700-2100 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): sieve-and-factorization-advanced, modular-inverse-and-ncr, big-integers-and-precision
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- exactly-k-prime-factors (S4, L2): "Count Numbers with K Distinct Prime Factors" · topics: number-theory, prefix-sums · patterns: sieve-of-eratosthenes, count-over-multiples, prefix-count-queries
- square-product-pairs (S4, L2): "Count Pairs Whose Product is a Perfect Square" · topics: number-theory, hashing · patterns: smallest-prime-factor-sieve, square-free-part, count-equal-pairs
- factorial-divisible-power (S4, L2): "Largest Power of M Dividing N Factorial" · topics: number-theory, math · patterns: legendre-formula, prime-factorization, sieve-of-eratosthenes
- stretch-product-queries-mod (S4, L2): "Range Product Queries Modulo a Prime" · topics: modular-arithmetic, prefix-sums, math · patterns: prefix-products, modular-inverse, range-queries
- divisor-sum-from-factorization (S4, L2): "Count and Sum of Divisors from Prime Factors" · topics: modular-arithmetic, number-theory, math · patterns: modular-inverse, geometric-series-mod, fast-power
- repeated-squaring-steps (S4, L2): "Value After K Rounds of Squaring Modulo a Prime" · topics: modular-arithmetic, math · patterns: fast-power, fermat-exponent-reduction
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- ax + by = g ka hal extended Euclid se nikaalna
- Linear Diophantine ke saare hal aur range me hal ginna
- Do congruences ko CRT se jodna, phir kai
- Coprime na hon to bhi CRT (lcm 10^18 paar: __int128 / Math.multiplyHigh)
lesson: about 2,300 words of English and as many of Hinglish; 11 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: 1800+ ke maths sawaal
 2. concept: Extended Euclid
 3. concept: Linear Diophantine: saare hal, range me ginti
 4. concept: CRT: do congruences, phir kai
 5. concept: CRT jab moduli coprime na hon
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Galat-fehmi: 'CRT me mod hamesha coprime hote hain'
10. interview: Contest me kaise pehchaanein
11. summary: Saar aur revision card
C++ notes (Hinglish): CRT me lcm 10^18 paar ja sakta hai: __int128.
Java notes (Hinglish): CRT me Math.multiplyHigh ya BigInteger; Math.multiplyExact se overflow debug.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S10/extended-euclid-and-crt/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `euler-phi-and-exponent-towers`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S10 · euler-phi-and-exponent-towers
stage: S10, CP 2: Specialist se Expert (CF 1600-1900)
stage target: CF 1600-1900 (Specialist → Expert) · ICPC regional ke medium sawaal
module: s10-math-3 (module 5 of 8 in S10); curriculum title: Maths III aur geometry I
placement.module (English, use exactly): Maths III and geometry I
chapter: euler-phi-and-exponent-towers (chapter 2 of 7 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Euler phi, Euler's theorem aur exponent towers
position base: 100 (the lesson at position 100; its problems at 101-112, easiest first)
problems: 12 = L2 2 (medium) · L3 10 (hard)
problem positions by level: L2 at 101-102 · L3 at 103-112
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1800-2200 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): extended-euclid-and-crt
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- exactly-k-prime-factors (S4, L2): "Count Numbers with K Distinct Prime Factors" · topics: number-theory, prefix-sums · patterns: sieve-of-eratosthenes, count-over-multiples, prefix-count-queries
- square-product-pairs (S4, L2): "Count Pairs Whose Product is a Perfect Square" · topics: number-theory, hashing · patterns: smallest-prime-factor-sieve, square-free-part, count-equal-pairs
- factorial-divisible-power (S4, L2): "Largest Power of M Dividing N Factorial" · topics: number-theory, math · patterns: legendre-formula, prime-factorization, sieve-of-eratosthenes
- stretch-product-queries-mod (S4, L2): "Range Product Queries Modulo a Prime" · topics: modular-arithmetic, prefix-sums, math · patterns: prefix-products, modular-inverse, range-queries
- divisor-sum-from-factorization (S4, L2): "Count and Sum of Divisors from Prime Factors" · topics: modular-arithmetic, number-theory, math · patterns: modular-inverse, geometric-series-mod, fast-power
- repeated-squaring-steps (S4, L2): "Value After K Rounds of Squaring Modulo a Prime" · topics: modular-arithmetic, math · patterns: fast-power, fermat-exponent-reduction
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- phi ko formula se aur sieve se nikaalna
- Euler's theorem se a^b mod m me b chhota karna
- a^(b^c) mod m generalized Euler niyam se (jab gcd ≠ 1)
- Element ka order aur primitive root ki pehli jhalak paana
lesson: about 2,200 words of English and as many of Hinglish; 11 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: bada exponent chhota karna
 2. concept: phi: formula aur sieve
 3. concept: Euler's theorem
 4. concept: Exponent towers: generalized Euler (gcd ≠ 1)
 5. concept: Order of an element aur primitive root ki jhalak
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Galat-fehmi: 'a^b mod m me b ko hamesha b mod phi(m) kar do'
10. interview: Contest me kaise pehchaanein
11. summary: Saar aur revision card
C++ notes (Hinglish): phi sieve O(n log log n) vector<int>; tower me exponent `b % phi + phi` (jab b ≥ phi) ka niyam.
Java notes (Hinglish): phi sieve int[]; recursion depth tower me log m (safe); long me guna phir %.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S10/euler-phi-and-exponent-towers/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `lucas-legendre-and-ncr-mod-composite`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S10 · lucas-legendre-and-ncr-mod-composite
stage: S10, CP 2: Specialist se Expert (CF 1600-1900)
stage target: CF 1600-1900 (Specialist → Expert) · ICPC regional ke medium sawaal
module: s10-math-3 (module 5 of 8 in S10); curriculum title: Maths III aur geometry I
placement.module (English, use exactly): Maths III and geometry I
chapter: lucas-legendre-and-ncr-mod-composite (chapter 3 of 7 in this module)
chapter title in the curriculum (Hinglish; write your own English title): nCr ke bade roop: Legendre, Kummer, Lucas aur mod p^k
position base: 200 (the lesson at position 200; its problems at 201-210, easiest first)
problems: 10 = L3 10 (hard)
problem positions by level: L3 at 201-210
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1900-2200 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): extended-euclid-and-crt, modular-inverse-and-ncr
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- stretch-product-queries-mod (S4, L2): "Range Product Queries Modulo a Prime" · topics: modular-arithmetic, prefix-sums, math · patterns: prefix-products, modular-inverse, range-queries
- divisor-sum-from-factorization (S4, L2): "Count and Sum of Divisors from Prime Factors" · topics: modular-arithmetic, number-theory, math · patterns: modular-inverse, geometric-series-mod, fast-power
- repeated-squaring-steps (S4, L2): "Value After K Rounds of Squaring Modulo a Prime" · topics: modular-arithmetic, math · patterns: fast-power, fermat-exponent-reduction
- exactly-k-prime-factors (S4, L2): "Count Numbers with K Distinct Prime Factors" · topics: number-theory, prefix-sums · patterns: sieve-of-eratosthenes, count-over-multiples, prefix-count-queries
- square-product-pairs (S4, L2): "Count Pairs Whose Product is a Perfect Square" · topics: number-theory, hashing · patterns: smallest-prime-factor-sieve, square-free-part, count-equal-pairs
- factorial-divisible-power (S4, L2): "Largest Power of M Dividing N Factorial" · topics: number-theory, math · patterns: legendre-formula, prime-factorization, sieve-of-eratosthenes
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Legendre se n! me p ka exponent nikaalna
- Kummer se nCr me p ki power (carries) batana
- Lucas se n bada aur p chhota wala nCr mod p
- nCr mod p^k aur CRT se composite mod ki jhalak
lesson: about 2,200 words of English and as many of Hinglish; 11 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: n bada, mod chhota ya composite
 2. concept: Legendre: p ka exponent n! me
 3. concept: Kummer: carries
 4. concept: Lucas (n bada, p chhota)
 5. concept: nCr mod p^k aur CRT se composite (jhalak)
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Galat-fehmi: 'mod prime na ho to bhi inverse mil jaayega'
10. interview: Contest me kaise pehchaanein
11. summary: Saar aur revision card
C++ notes (Hinglish): Lucas me factorial table sirf p tak; p^k ke liye p-free factorial; CRT ke liye __int128.
Java notes (Hinglish): Factorial aur inverse factorial `long[]` me sirf p tak; har guna ke baad `% p`; CRT jodte waqt `Math.multiplyHigh` ya `BigInteger` (long double nahi hai).
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S10/lucas-legendre-and-ncr-mod-composite/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `inclusion-exclusion-and-counting-2`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S10 · inclusion-exclusion-and-counting-2
stage: S10, CP 2: Specialist se Expert (CF 1600-1900)
stage target: CF 1600-1900 (Specialist → Expert) · ICPC regional ke medium sawaal
module: s10-math-3 (module 5 of 8 in S10); curriculum title: Maths III aur geometry I
placement.module (English, use exactly): Maths III and geometry I
chapter: inclusion-exclusion-and-counting-2 (chapter 4 of 7 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Combinatorics II: inclusion-exclusion, Catalan, derangements
position base: 300 (the lesson at position 300; its problems at 301-317, easiest first)
problems: 17 = L2 3 (medium) · L3 14 (hard)
problem positions by level: L2 at 301-303 · L3 at 304-317
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1800-2200 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): combinatorics-basics, bitmask-subsets-and-xor-tricks
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- shortest-stretch-or-at-least-k (S4, L3): "Shortest Subarray With OR at Least K" · topics: bit-manipulation, two-pointers, sliding-window · patterns: per-bit-counts, shrinkable-window, monotone-or
- distinct-or-of-stretches (S4, L3): "Count Distinct OR Values of All Subarrays" · topics: bit-manipulation, arrays · patterns: ors-ending-here, monotone-bitwise-chain, dedupe-adjacent
- closest-xor-pair (S4, L2): "Smallest XOR of Any Pair" · topics: bit-manipulation, sorting · patterns: highest-differing-bit, sort-then-adjacent
- best-and-pair (S4, L2): "Largest Bitwise AND of Any Pair" · topics: bit-manipulation, greedy · patterns: greedy-from-top-bit, candidate-filtering
- set-bits-up-to-n (S4, L2): "Count All One Bits From 1 to N" · topics: bit-manipulation, math · patterns: count-per-bit, cycle-counting
- range-and-of-days (S4, L2): "Bitwise AND of All Numbers From L to R" · topics: bit-manipulation · patterns: common-binary-prefix, range-and
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Inclusion-exclusion se 'kam se kam ek' / 'koi nahi' wale count nikal sakta hai
- Bitmask se inclusion-exclusion chala sakta hai (kisi se bhi divisible)
- Catalan aur derangement ke formula aur kahan aate hain bata sakta hai
- Obstacles ke saath grid paths combinatorics se gin sakta hai
lesson: about 2,500 words of English and as many of Hinglish; 13 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: counting ka agla level
 2. concept: Inclusion-exclusion
 3. concept: Bitmask PIE
 4. concept: Derangements
 5. concept: Catalan numbers aur bracket sequences
 6. concept: Obstacles wale grid paths (sort + DP over obstacles)
 7. concept: Binomial identities: Vandermonde, hockey stick
 8. example: Hal kiye udaharan (C++ aur Java)
 9. concept: Dry run: kadam-kadam (visual)
10. note: C++ aur Java: kya alag hai
11. misconception: Galat-fehmi: 'PIE me saare sign + hote hain'
12. interview: Contest me kaise pehchaanein
13. summary: Saar aur revision card
C++ notes (Hinglish): PIE me sign __builtin_popcount(mask) & 1 se; mod me ghata ke baad + MOD.
Java notes (Hinglish): Integer.bitCount(mask) & 1 se sign; Math.floorMod.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S10/inclusion-exclusion-and-counting-2/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `game-theory`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S10 · game-theory
stage: S10, CP 2: Specialist se Expert (CF 1600-1900)
stage target: CF 1600-1900 (Specialist → Expert) · ICPC regional ke medium sawaal
module: s10-math-3 (module 5 of 8 in S10); curriculum title: Maths III aur geometry I
placement.module (English, use exactly): Maths III and geometry I
chapter: game-theory (chapter 5 of 7 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Game theory: Nim aur Sprague-Grundy
position base: 400 (the lesson at position 400; its problems at 401-415, easiest first)
problems: 15 = L2 3 (medium) · L3 12 (hard)
problem positions by level: L2 at 401-403 · L3 at 404-415
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1600-2100 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): games-basics, bitwise-problem-patterns
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- vegetable-truck-one-long-drive (S7, L3): "Cheapest Route with One Extra Long Jump Allowed" · topics: dynamic-programming, arrays · patterns: linear-dp, sliding-window-minimum, monotonic-queue, two-states
- harvester-rentals-with-idle-days (S7, L2): "Most Profit from Fixed Length Jobs with Gaps" · topics: dynamic-programming, arrays · patterns: linear-dp, take-or-skip, prefix-sums
- flooded-field-stone-hops (S7, L2): "Count Ways to Cross with Bounded Jumps" · topics: dynamic-programming, strings · patterns: linear-dp, count-ways, sliding-window-sum
- shortest-stretch-or-at-least-k (S4, L3): "Shortest Subarray With OR at Least K" · topics: bit-manipulation, two-pointers, sliding-window · patterns: per-bit-counts, shrinkable-window, monotone-or
- distinct-or-of-stretches (S4, L3): "Count Distinct OR Values of All Subarrays" · topics: bit-manipulation, arrays · patterns: ors-ending-here, monotone-bitwise-chain, dedupe-adjacent
- closest-xor-pair (S4, L2): "Smallest XOR of Any Pair" · topics: bit-manipulation, sorting · patterns: highest-differing-bit, sort-then-adjacent
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Winning/losing positions DP se nikal sakta hai
- Nim ka XOR niyam aur uska proof samjha sakta hai
- Sprague-Grundy (mex) se kai games jod sakta hai
- Chhote cases ke brute se pattern dhoondh sakta hai
lesson: about 2,500 words of English and as many of Hinglish; 14 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: CF aur ICPC dono me
 2. concept: Win/lose positions
 3. concept: Nim aur XOR
 4. concept: Grundy numbers aur mex
 5. concept: Games ka jod
 6. concept: Brute se pattern
 7. concept: Misère ki jhalak
 8. concept: Cyclic games: terminal se ulta BFS (win/lose/draw)
 9. example: Hal kiye udaharan (C++ aur Java)
10. concept: Dry run: kadam-kadam (visual)
11. note: C++ aur Java: kya alag hai
12. misconception: Galat-fehmi: 'pehla khiladi hamesha jeetta hai'
13. interview: Contest me kaise pehchaanein
14. summary: Saar aur revision card
C++ notes (Hinglish): mex ke liye chhota bool array har state par (set dheema).
Java notes (Hinglish): mex ke liye boolean[] reuse karo (har baar new nahi).
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S10/game-theory/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `matrix-exponentiation`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S10 · matrix-exponentiation
stage: S10, CP 2: Specialist se Expert (CF 1600-1900)
stage target: CF 1600-1900 (Specialist → Expert) · ICPC regional ke medium sawaal
module: s10-math-3 (module 5 of 8 in S10); curriculum title: Maths III aur geometry I
placement.module (English, use exactly): Maths III and geometry I
chapter: matrix-exponentiation (chapter 6 of 7 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Matrix exponentiation: linear recurrences 10^18 tak
position base: 500 (the lesson at position 500; its problems at 501-513, easiest first)
problems: 13 = L2 3 (medium) · L3 10 (hard)
problem positions by level: L2 at 501-503 · L3 at 504-513
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1800-2100 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): modular-arithmetic-and-fast-power, dp-1d
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- stretch-product-queries-mod (S4, L2): "Range Product Queries Modulo a Prime" · topics: modular-arithmetic, prefix-sums, math · patterns: prefix-products, modular-inverse, range-queries
- divisor-sum-from-factorization (S4, L2): "Count and Sum of Divisors from Prime Factors" · topics: modular-arithmetic, number-theory, math · patterns: modular-inverse, geometric-series-mod, fast-power
- repeated-squaring-steps (S4, L2): "Value After K Rounds of Squaring Modulo a Prime" · topics: modular-arithmetic, math · patterns: fast-power, fermat-exponent-reduction
- vegetable-truck-one-long-drive (S7, L3): "Cheapest Route with One Extra Long Jump Allowed" · topics: dynamic-programming, arrays · patterns: linear-dp, sliding-window-minimum, monotonic-queue, two-states
- harvester-rentals-with-idle-days (S7, L2): "Most Profit from Fixed Length Jobs with Gaps" · topics: dynamic-programming, arrays · patterns: linear-dp, take-or-skip, prefix-sums
- flooded-field-stone-hops (S7, L2): "Count Ways to Cross with Bounded Jumps" · topics: dynamic-programming, strings · patterns: linear-dp, count-ways, sliding-window-sum
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Linear recurrence ko matrix roop me likh sakta hai
- Matrix power O(k³ log n) me nikal sakta hai
- Graph me exactly L length ke paths gin sakta hai
- Constant term aur kai sequences wali recurrences sambhal sakta hai
lesson: about 2,350 words of English and as many of Hinglish; 12 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: n = 10^18 tak DP
 2. concept: Recurrence → matrix
 3. concept: Matrix multiply mod
 4. concept: Fast power
 5. concept: L length ke paths
 6. concept: (min,+) matrix power: exactly k edges wala shortest path
 7. example: Hal kiye udaharan (C++ aur Java)
 8. concept: Dry run: kadam-kadam (visual)
 9. note: C++ aur Java: kya alag hai
10. misconception: Galat-fehmi: 'matrix guna me kram se farq nahi'
11. interview: Contest me kaise pehchaanein
12. summary: Saar aur revision card
C++ notes (Hinglish): array<array<ll, K>, K> ya vector; inner loop me mod kam karo (accumulate phir mod).
Java notes (Hinglish): long[][]; inner loop k-i-j kram cache ke liye; mod har guna ke baad (long overflow).
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S10/matrix-exponentiation/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `geometry-basics`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S10 · geometry-basics
stage: S10, CP 2: Specialist se Expert (CF 1600-1900)
stage target: CF 1600-1900 (Specialist → Expert) · ICPC regional ke medium sawaal
module: s10-math-3 (module 5 of 8 in S10); curriculum title: Maths III aur geometry I
placement.module (English, use exactly): Maths III and geometry I
chapter: geometry-basics (chapter 7 of 7 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Geometry I: vectors, cross product, orientation, polygon area
position base: 600 (the lesson at position 600; its problems at 601-614, easiest first)
problems: 14 = L2 3 (medium) · L3 11 (hard)
problem positions by level: L2 at 601-603 · L3 at 604-614
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1700-2100 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): overflow-and-big-numbers, sorting-with-comparators, cp-setup-and-templates, big-integers-and-precision
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- handshakes-big (S1, L1): "Count Handshakes Among a Huge Group" · topics: integer-overflow, math, arithmetic · patterns: closed-form-formula, multiply-before-divide, choose-type-by-range
- chessboard-squares-big (S1, L1): "Count All Squares on an N by N Board" · topics: integer-overflow, math, arithmetic · patterns: closed-form-formula, multiply-before-divide, choose-type-by-range
- product-mod-billion (S1, L0): "Remainder of a Large Product" · topics: integer-overflow, modulo, arithmetic · patterns: choose-type-by-range, mod-of-product
- exact-ratio-standings (S3, L2): "Rank Clubs by Exact Win Ratio" · topics: sorting, math · patterns: custom-comparator, cross-multiplication, multi-key-sort
- weighted-job-order (S3, L2): "Order Jobs to Minimise the Total Weighted Penalty" · topics: sorting, greedy, math · patterns: exchange-argument, custom-comparator, cross-multiplication
- word-frequency-rank (S3, L1): "Rank Words by How Often They Appear" · topics: sorting, strings, counting · patterns: sort-then-count-runs, custom-comparator
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Points aur vectors ke saath dot/cross product nikal sakta hai
- Orientation (left/right turn) aur segment intersection check kar sakta hai
- Shoelace se polygon area aur Pick's theorem laga sakta hai
- Integer geometry se precision ki galtiyan bacha sakta hai
lesson: about 2,500 words of English and as many of Hinglish; 15 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: ICPC ke lagbhag har set me geometry
 2. concept: Point/vector struct
 3. concept: Dot aur cross product
 4. concept: Orientation aur CCW
 5. concept: Segment intersection
 6. concept: Polygon area (shoelace), Pick's theorem
 7. concept: Precision: integers, epsilon, long double
 8. concept: Angular sort bina atan2 (half + cross)
 9. concept: Point se segment ki doori
10. example: Hal kiye udaharan (C++ aur Java)
11. concept: Dry run: kadam-kadam (visual)
12. note: C++ aur Java: kya alag hai
13. misconception: Galat-fehmi: 'slope ko double se compare karna safe hai'
14. interview: Contest me kaise pehchaanein
15. summary: Saar aur revision card
C++ notes (Hinglish): struct P { long long x, y; } + operator overloading; long double; atan2 se angle sort (dhyan se).
Java notes (Hinglish): Operator overloading nahi: static cross(a, b) jaise methods; long coordinates; long double nahi, isliye integer hisaab par zor.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S10/geometry-basics/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

### S10 module 6: Ad hoc, greedy and maths: the heart of Div 2 C and D (`s10-adhoc`)

#### `greedy-and-observations-1800`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S10 · greedy-and-observations-1800
stage: S10, CP 2: Specialist se Expert (CF 1600-1900)
stage target: CF 1600-1900 (Specialist → Expert) · ICPC regional ke medium sawaal
module: s10-adhoc (module 6 of 8 in S10); curriculum title: Ad-hoc, greedy aur maths: Div 2 C/D ka dil
placement.module (English, use exactly): Ad hoc, greedy and maths: the heart of Div 2 C and D
chapter: greedy-and-observations-1800 (chapter 1 of 3 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Greedy aur observation 1800 par: sort key, jawab ki shakal, ulta process
position base: 0 (the lesson at position 0; its problems at 1-18, easiest first)
problems: 18 = L2 4 (medium) · L3 14 (hard)
problem positions by level: L2 at 1-4 · L3 at 5-18
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1600-1900 (spread evenly; the lower levels in the lower half)
asked in interviews: low · ICPC: yes
prerequisites (chapter slugs): greedy-proofs-exchange-argument, observations-and-invariants, ladder-1500-1700
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- fest-props-k-cards (S5, L3): "Buy the Most Items with K Discount Coupons" · topics: greedy, heap · patterns: regret-greedy, greedy-with-heap, two-keys-sort-and-heap, exchange-argument, greedy-counterexample
- onion-mandi-daily-caps (S5, L3): "Maximum Profit Trading with a Daily Limit" · topics: greedy, heap · patterns: regret-greedy, greedy-with-heap, exchange-argument, greedy-counterexample
- gali-slabs-rising-cheapest (S5, L3): "Cheapest Way to Make an Array Non-Decreasing" · topics: greedy, heap · patterns: regret-greedy, greedy-with-heap, exchange-argument, greedy-counterexample
- pattern-proof-tiles (S3, L1): "Count Tilings of a 2 by N Path" · topics: math, dynamic-programming, combinatorics · patterns: pattern-then-proof, linear-recurrence
- triple-under-limit (S3, L1): "Count Triangles with No Angle Above 90 Degrees" · topics: brute-force, math, geometry · patterns: small-range-brute-force, sort-then-check
- small-range-brute-pair (S3, L1): "Rectangle Sides from Area and Perimeter" · topics: brute-force, math, implementation · patterns: small-range-brute-force, fix-one-derive-other
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Sort karne ki sahi key dhoondhna aur exchange se saabit karna
- Jawab ki shakal (upper/lower bound) pehle nikaal kar construction se mila dena
- Process ko ulta (aakhir se) soch kar greedy banana
- Greedy ko multiset/heap ke saath tez karna
- 5 minute me proof ya counter-example (brute ke saath) dhoondhna
lesson: about 2,300 words of English and as many of Hinglish; 12 sections; 4 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: Div 2 C/D zyadatar yahi hain
 2. concept: Sort karke socho: kaunsa key
 3. concept: Jawab ki shakal: upper/lower bound
 4. concept: Ulta process: aakhir se socho
 5. concept: Greedy + multiset/heap
 6. concept: Proof ya counter-example 5 minute me
 7. example: Hal kiye udaharan (C++ aur Java)
 8. concept: Dry run: kadam-kadam (visual)
 9. note: C++ aur Java: kya alag hai
10. misconception: Galat-fehmi: 'jo greedy sample pass kare wahi sahi'
11. interview: Contest me kaise pehchaanein
12. summary: Saar aur revision card
C++ notes (Hinglish): `multiset` + `prev(end())`; brute ko stress script me jodo; sort key ke liye lambda comparator.
Java notes (Hinglish): `TreeMap<Integer,Integer>` count se multiset; `PriorityQueue` lazy deletion; brute + stress apne template se.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S10/greedy-and-observations-1800/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `constructive-and-math-adhoc-1800`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S10 · constructive-and-math-adhoc-1800
stage: S10, CP 2: Specialist se Expert (CF 1600-1900)
stage target: CF 1600-1900 (Specialist → Expert) · ICPC regional ke medium sawaal
module: s10-adhoc (module 6 of 8 in S10); curriculum title: Ad-hoc, greedy aur maths: Div 2 C/D ka dil
placement.module (English, use exactly): Ad hoc, greedy and maths: the heart of Div 2 C and D
chapter: constructive-and-math-adhoc-1800 (chapter 2 of 3 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Constructive aur maths ad-hoc 1800 par: parity, gcd, MEX, invariants
position base: 100 (the lesson at position 100; its problems at 101-116, easiest first)
problems: 16 = L2 3 (medium) · L3 13 (hard)
problem positions by level: L2 at 101-103 · L3 at 104-116
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1600-1900 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): constructive-algorithms-2, number-theory-basics, bitwise-problem-patterns
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- exactly-k-prime-factors (S4, L2): "Count Numbers with K Distinct Prime Factors" · topics: number-theory, prefix-sums · patterns: sieve-of-eratosthenes, count-over-multiples, prefix-count-queries
- square-product-pairs (S4, L2): "Count Pairs Whose Product is a Perfect Square" · topics: number-theory, hashing · patterns: smallest-prime-factor-sieve, square-free-part, count-equal-pairs
- factorial-divisible-power (S4, L2): "Largest Power of M Dividing N Factorial" · topics: number-theory, math · patterns: legendre-formula, prime-factorization, sieve-of-eratosthenes
- diverse-gcd-grid (S4, L2): "Grid Whose Row and Column GCDs Are All Different" · topics: constructive, gcd, number-theory, multiple-test-cases · patterns: lower-bound-then-match, direct-construction, print-any
- odd-sum-blocks-split (S4, L2): "Split Into Exactly K Blocks With Odd Sums" · topics: constructive, parity, multiple-test-cases · patterns: parity-invariant, direct-construction, print-any
- k-distinct-gaps-order (S4, L2): "Permutation With Exactly K Different Gaps" · topics: constructive, permutations, multiple-test-cases · patterns: zig-zag, direct-construction, print-any
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Parity, gcd aur divisibility ke observation se impossible case pehle pakadna
- MEX aur permutation wali constructions banana
- Operation ke invariant (kya kabhi nahi badalta) se jawab ki shart nikaalna
- Chhote n par brute se pattern nikaal kar construction saabit karna
lesson: about 2,300 words of English and as many of Hinglish; 12 sections; 4 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: 'koi bhi sahi jawab chhaapo' wale sawaal
 2. concept: Parity, gcd aur divisibility ke observations
 3. concept: MEX ki constructions
 4. concept: Permutation constructions
 5. concept: Operation invariants: kya kabhi nahi badalta
 6. concept: Chhote n par brute se pattern
 7. example: Hal kiye udaharan (C++ aur Java)
 8. concept: Dry run: kadam-kadam (visual)
 9. note: C++ aur Java: kya alag hai
10. misconception: Galat-fehmi: 'construction mil gayi to proof ki zaroorat nahi'
11. interview: Contest me kaise pehchaanein
12. summary: Saar aur revision card
C++ notes (Hinglish): Custom checker wale sawaal: koi bhi sahi output chalega; brute checker se apna output jaancho.
Java notes (Hinglish): Custom checker: koi bhi sahi output chalega; bada output `StringBuilder` + ek `PrintWriter.print`; brute checker apne template me `assert` ke saath (`java -ea`).
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S10/constructive-and-math-adhoc-1800/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `binary-search-and-two-pointers-1800`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S10 · binary-search-and-two-pointers-1800
stage: S10, CP 2: Specialist se Expert (CF 1600-1900)
stage target: CF 1600-1900 (Specialist → Expert) · ICPC regional ke medium sawaal
module: s10-adhoc (module 6 of 8 in S10); curriculum title: Ad-hoc, greedy aur maths: Div 2 C/D ka dil
placement.module (English, use exactly): Ad hoc, greedy and maths: the heart of Div 2 C and D
chapter: binary-search-and-two-pointers-1800 (chapter 3 of 3 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Binary search aur two pointers 1800 par: check me greedy, DP ya graph
position base: 200 (the lesson at position 200; its problems at 201-214, easiest first)
problems: 14 = L2 2 (medium) · L3 12 (hard)
problem positions by level: L2 at 201-202 · L3 at 203-214
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1600-1900 (spread evenly; the lower levels in the lower half)
asked in interviews: low · ICPC: yes
prerequisites (chapter slugs): binary-search-on-answer, two-pointers, fenwick-tree
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- p-pairs-closest-heights (S4, L3): "Form P Pairs to Minimise the Largest Difference" · topics: binary-search, sorting, greedy · patterns: binary-search-on-answer, minimise-the-maximum, feasibility-check, greedy-check, exchange-argument
- torches-for-night-patrol (S4, L3): "Longest Time K Torches Can Run on Swappable Batteries" · topics: binary-search, sorting, prefix-sums, greedy · patterns: binary-search-on-answer, maximise-the-answer, feasibility-check, capped-sum-check, exchange-or-wrap-around-proof
- letters-erased-still-hidden (S4, L3): "Last Deletion After Which a Subsequence Survives" · topics: binary-search, strings, two-pointers · patterns: binary-search-on-answer, last-true, subsequence-check, time-stamps
- three-shops-closest-prices (S4, L3): "Smallest Range Picking One from Three Sorted Lists" · topics: two-pointers, arrays, sorting · patterns: pointers-over-several-sequences, advance-the-minimum
- count-pairs-in-range-sum (S4, L3): "Count Pairs with Sum Between L and R" · topics: two-pointers, sorting, arrays · patterns: opposite-end-pointers, count-at-most-minus-count-below
- stall-pairs-far-apart (S4, L2): "Maximum Pairs That Are at Least D Apart" · topics: two-pointers, sorting, greedy · patterns: half-and-half-pointers, first-k-with-last-k, max-matching-on-a-line
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Binary search on answer ke check me greedy, DP ya graph lagana
- Two pointers ko multiset/BIT ke saath chalana
- count(≤ x) nikaal kar k-th value binary search se dhoondhna
- Check function monotone kyun hai, ye saabit karna
lesson: about 2,200 words of English and as many of Hinglish; 11 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: 'jawab par binary search' ka asli roop
 2. concept: BS on answer + greedy/DP/graph check
 3. concept: Two pointers + multiset/BIT
 4. concept: count(<= x) se k-th value
 5. concept: Monotonicity saabit karna
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Galat-fehmi: 'har min-max sawaal par binary search lagta hai'
10. interview: Contest me kaise pehchaanein
11. summary: Saar aur revision card
C++ notes (Hinglish): `lo + (hi - lo) / 2`; check me reset ka kharch gino (har iteration O(n)).
Java notes (Hinglish): `long lo, hi` aur `lo + (hi - lo) / 2`; check ke andar naye `int[]` mat banao (GC + TLE), ek baar bana kar `Arrays.fill` se reset; multiset ke liye `TreeMap<Integer,Integer>` count.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S10/binary-search-and-two-pointers-1800/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

### S10 module 7: Starting an ICPC team: format and roles (`s10-icpc-team`)

#### `icpc-format-and-rules`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S10 · icpc-format-and-rules
stage: S10, CP 2: Specialist se Expert (CF 1600-1900)
stage target: CF 1600-1900 (Specialist → Expert) · ICPC regional ke medium sawaal
module: s10-icpc-team (module 7 of 8 in S10); curriculum title: ICPC team ki shuruaat: format aur roles
placement.module (English, use exactly): Starting an ICPC team: format and roles
chapter: icpc-format-and-rules (chapter 1 of 2 in this module)
chapter title in the curriculum (Hinglish; write your own English title): ICPC: format, niyam aur raasta
position base: 0 (the lesson at position 0; its problems at none, easiest first)
problems: none (this chapter's practice is its quiz; no dsa-problem items)
rating band (the problems' "rating" field): - (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): virtual-contests-and-rating-plan
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- upsolve-time-budget (S4, L2): "Most Problems Solvable Within a Time Budget" · topics: sorting, prefix-sums, binary-search · patterns: greedy-shortest-first, last-true
- rating-stays-above (S4, L2): "First Contest After Which the Rating Stayed at Target" · topics: binary-search, arrays · patterns: suffix-minimum, first-true
- weakest-category-in-days (S4, L2): "Most Frequent Category in a Range of the Log" · topics: prefix-sums, arrays · patterns: range-count-queries, prefix-count-per-value
- equal-sum-one-swap (S4, L2): "Swap One Pair to Make Two Array Sums Equal" · topics: hashing, math, stress-testing · patterns: target-difference-lookup, parity-check, brute-vs-fast-compare
- shortest-first-vs-best (S4, L2): "Shortest-First Booking Against the Most Possible Bookings" · topics: greedy, sorting, stress-testing · patterns: greedy-counterexample, sort-by-end, brute-vs-fast-compare
- days-between-far-dates (S4, L2): "Number of Days Between Two Dates" · topics: math, dates, stress-testing · patterns: count-from-a-fixed-origin, brute-vs-fast-compare
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- ICPC ka format (3 ki team, ek computer, 5 ghante, penalty) samjha sakta hai
- Online round se regional aur aage ka raasta bata sakta hai
- Scoreboard, balloons, clarifications aur freeze ka matlab jaanta hai
- Team aur eligibility ke niyam kahan dekhne hain jaanta hai
lesson: about 1,600 words of English and as many of Hinglish; 11 sections; 1 worked examples (each a whole program in C++ and in Java); 8 quiz questions; dry-run slides: no
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: ICPC individual contest se alag khel hai
 2. concept: Format: team, ek computer, 5 ghante
 3. concept: Scoring: problems aur penalty time
 4. concept: Online round → regional → aage
 5. concept: Scoreboard, freeze, clarifications
 6. concept: Niyam aur eligibility: official site par jaanch
 7. example: Hal kiye udaharan
 8. note: C++ aur Java: kya alag hai
 9. misconception: Galat-fehmi: 'teen achhe coder = achhi team'
10. interview: Sawaal-jawab
11. summary: Saar aur revision card
C++ notes (Hinglish): ICPC me C++ sabse aam; judge ke compiler flags pehle se pata karo.
Java notes (Hinglish): Java allowed; BigInteger ka fayda; class ka naam judge ke niyam se (aksar Main).
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S10/icpc-format-and-rules/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `team-roles-and-strategy`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S10 · team-roles-and-strategy
stage: S10, CP 2: Specialist se Expert (CF 1600-1900)
stage target: CF 1600-1900 (Specialist → Expert) · ICPC regional ke medium sawaal
module: s10-icpc-team (module 7 of 8 in S10); curriculum title: ICPC team ki shuruaat: format aur roles
placement.module (English, use exactly): Starting an ICPC team: format and roles
chapter: team-roles-and-strategy (chapter 2 of 2 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Team strategy: roles, ek computer, problems baantna
position base: 100 (the lesson at position 100; its problems at 101-116, easiest first)
problems: 16 = L2 6 (medium) · L3 10 (hard)
problem positions by level: L2 at 101-106 · L3 at 107-116
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1600-2200 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): icpc-format-and-rules
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- upsolve-time-budget (S4, L2): "Most Problems Solvable Within a Time Budget" · topics: sorting, prefix-sums, binary-search · patterns: greedy-shortest-first, last-true
- rating-stays-above (S4, L2): "First Contest After Which the Rating Stayed at Target" · topics: binary-search, arrays · patterns: suffix-minimum, first-true
- weakest-category-in-days (S4, L2): "Most Frequent Category in a Range of the Log" · topics: prefix-sums, arrays · patterns: range-count-queries, prefix-count-per-value
- equal-sum-one-swap (S4, L2): "Swap One Pair to Make Two Array Sums Equal" · topics: hashing, math, stress-testing · patterns: target-difference-lookup, parity-check, brute-vs-fast-compare
- shortest-first-vs-best (S4, L2): "Shortest-First Booking Against the Most Possible Bookings" · topics: greedy, sorting, stress-testing · patterns: greedy-counterexample, sort-by-end, brute-vs-fast-compare
- days-between-far-dates (S4, L2): "Number of Days Between Two Dates" · topics: math, dates, stress-testing · patterns: count-from-a-fixed-origin, brute-vs-fast-compare
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Team me roles (reader, coder, thinker) aur unka badalna tay kar sakta hai
- Pehle ghante me problems baant kar aasan wale jaldi AC karwa sakta hai
- Paper par debugging se computer khaali rakh sakta hai
- Scoreboard padh kar end-game ke faisle le sakta hai
lesson: about 2,000 words of English and as many of Hinglish; 11 sections; 2 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: no
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: ek computer sabse keemti cheez
 2. concept: Roles aur unka badalna
 3. concept: Pehla ghanta: padhna aur baantna
 4. concept: Paper debugging aur print
 5. concept: Scoreboard padhna
 6. concept: Aakhri ghanta: kya chhodna
 7. example: Hal kiye udaharan
 8. note: C++ aur Java: kya alag hai
 9. misconception: Galat-fehmi: 'sab apna-apna problem karein'
10. interview: Contest me kaise pehchaanein
11. summary: Saar aur revision card
C++ notes (Hinglish): Team ki ek bhasha (aksar C++) taaki koi bhi kisi ka code padh sake.
Java notes (Hinglish): Java wale member ke liye BigInteger/geometry jaise problems; team template dono bhasha me.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S10/team-roles-and-strategy/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

### S10 module 8: The S10 ladder (`s10-ladder`)

#### `ladder-1700-1900`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S10 · ladder-1700-1900
stage: S10, CP 2: Specialist se Expert (CF 1600-1900)
stage target: CF 1600-1900 (Specialist → Expert) · ICPC regional ke medium sawaal
module: s10-ladder (module 8 of 8 in S10); curriculum title: S10 ka ladder
placement.module (English, use exactly): The S10 ladder
chapter: ladder-1700-1900 (chapter 1 of 1 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Ladder 1700-1900: Expert ka mixed set
position base: 0 (the lesson at position 0; its problems at 1-36, easiest first)
problems: 36 = L2 8 (medium) · L3 28 (hard)
problem positions by level: L2 at 1-8 · L3 at 9-36
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1700-1900
rating buckets (rating: problems): 1700: 8 (L2) · 1800: 14 · 1900: 14
asked in interviews: low · ICPC: yes
prerequisites (chapter slugs): ladder-1500-1700, segment-tree-lazy-propagation, offline-queries, functional-graphs, mst-advanced, euler-tour-and-subtree-queries, scc-and-condensation, shortest-path-tricks, tree-dp-and-rerooting, bitset-optimization, digit-dp, dp-with-data-structures, probability-and-expected-value, manacher-and-palindromes, euler-phi-and-exponent-towers, lucas-legendre-and-ncr-mod-composite, inclusion-exclusion-and-counting-2, game-theory, matrix-exponentiation, geometry-basics, greedy-and-observations-1800, constructive-and-math-adhoc-1800, binary-search-and-two-pointers-1800
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- worst-road-count-on-tanker-route (S6, L3): "Costliest Road on a Tree Path and Its Count" · topics: graphs, trees, union-find · patterns: kruskal, binary-lifting, path-maximum
- smallest-cost-spread-road-plan (S6, L3): "Connect Villages with the Smallest Cost Spread" · topics: graphs, greedy, union-find · patterns: kruskal, sliding-window, dsu
- cheapest-plan-after-every-survey (S6, L2): "Cheapest Village Network After Each New Road" · topics: graphs, greedy, union-find · patterns: incremental-mst, kruskal, dsu
- longest-rule-list-that-works (S6, L3): "Longest Prefix of Rules That Has No Cycle" · topics: graphs, topological-sort, binary-search, heap · patterns: binary-search-on-answer, topological-sort, min-heap
- earliest-and-latest-gate-turn (S6, L3): "Earliest and Latest Position in Any Topological Order" · topics: graphs, topological-sort, bitset · patterns: topological-sort, reachability, bitset
- ant-nest-least-late-room (S6, L3): "Smallest Maximum Lateness with Task Dependencies" · topics: graphs, topological-sort, greedy, heap · patterns: reverse-topological-sort, max-heap, exchange-argument
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Bina topic tag ke 1700-1900 band ke sawaalon me sahi technique pehchaane
- Contest jaisi time-limit me sawaalon ka kram aur samay tay kare
- Har galat ya adhoore sawaal ko 24 ghante me upsolve karke galti-diary me likhe
- Is stage ke 10 sabse aam jaal pehchaan kar unse bache
lesson: about 1,300 words of English and as many of Hinglish; 10 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: no
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Is set ka lakshya
 2. concept: Topic chhupa kyun: contest aur interview jaisa abhyaas
 3. concept: Kram aur time plan (kab hint, kab editorial)
 4. concept: Pattern pehchaano: clue se auzaar (nakshaa)
 5. example: Mixed worked examples
 6. misconception: 10 sabse aam galtiyan (is stage ki)
 7. concept: Upsolve aur galti-diary
 8. note: C++ aur Java: jaal ki list
 9. interview: Sawaal-jawab: contest aur interview me
10. summary: Saar aur revision card
C++ notes (Hinglish): Library se chipkao par samjho: segment tree, BIT, LCA templates; __int128 jahan mod bada.
Java notes (Hinglish): Iterative DFS, int[] pools, Math.multiplyHigh; Java TL tight ho to array-based structures.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S10/ladder-1700-1900/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

## S11: CP 3: Expert se Candidate Master (CF 1900-2200)

Target: CF 1900-2200 (Expert → Candidate Master) · ICPC regional ke hard sawaal.

### S11 module 1: Advanced data structures (`s11-advanced-ds`)

#### `merge-sort-tree-and-dynamic-segment-tree`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S11 · merge-sort-tree-and-dynamic-segment-tree
stage: S11, CP 3: Expert se Candidate Master (CF 1900-2200)
stage target: CF 1900-2200 (Expert → Candidate Master) · ICPC regional ke hard sawaal
module: s11-advanced-ds (module 1 of 7 in S11); curriculum title: Advanced data structures
placement.module (English, use exactly): Advanced data structures
chapter: merge-sort-tree-and-dynamic-segment-tree (chapter 1 of 8 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Segment tree III: descend, merge sort tree, dynamic segment tree, beats ki jhalak
position base: 0 (the lesson at position 0; its problems at 1-9, easiest first)
problems: 9 = L3 9 (hard)
problem positions by level: L3 at 1-9
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1900-2300 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): segment-tree-lazy-propagation, offline-queries
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- kth-call-in-tree (S5, L2): "Argument of the K-th Call in a Recursion" · topics: recursion · patterns: recursion-tree, leap-of-faith, call-count
- boss-chain-depths (S5, L2): "Depth of Every Employee Below Top Bosses" · topics: recursion, arrays · patterns: leap-of-faith, deep-recursion, memoization
- bead-necklace-count (S5, L2): "Count Red Beads in a Recursive String" · topics: recursion, divide-and-conquer · patterns: leap-of-faith, recursion-tree, halving, call-count
- stock-days-queries (S4, L2): "Sum of Running Totals over a Range" · topics: prefix-sums, arrays · patterns: range-sum-queries, prefix-of-prefix
- min-flips-sorted-signal (S4, L2): "Fewest Flips to Make a Binary String Sorted" · topics: prefix-sums, strings · patterns: prefix-count, split-point
- fair-removal-count (S4, L2): "Removals that Balance Odd and Even Positions" · topics: prefix-sums, arrays · patterns: prefix-sum-by-parity, remove-one-element, split-left-right
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Segment tree par descend karke 'pehla index jahan shart' O(log n) me nikaalna
- Merge sort tree se 'range me x se chhote kitne' O(log² n) me dena
- Dynamic (sparse) segment tree 10^9 coordinates par banana
- Segment tree beats (chmin) ka idea samajhna
lesson: about 2,400 words of English and as many of Hinglish; 12 sections; 3 worked examples (each a whole program in C++ and in Java); 10 quiz questions (5 of them revise the previous stage); dry-run slides: yes, at least 1
previous stage, for the 5 revision questions: S10, CP 2: Specialist se Expert (CF 1600-1900); its modules: Range query structures · Graphs II and trees · DP II · Strings II · Maths III and geometry I · Ad hoc, greedy and maths: the heart of Div 2 C and D · Starting an ICPC team: format and roles · The S10 ladder; its chapters: sparse-table-and-rmq, fenwick-tree, segment-tree-basics, segment-tree-lazy-propagation, offline-queries, lca-and-binary-lifting, functional-graphs, mst-advanced, euler-tour-and-subtree-queries, bridges-and-articulation-points, scc-and-condensation, shortest-path-tricks, tree-dp-and-rerooting, dp-optimizations-intro, bitmask-dp, bitset-optimization, digit-dp, dp-with-data-structures, probability-and-expected-value, string-hashing, kmp-and-z-function, manacher-and-palindromes, extended-euclid-and-crt, euler-phi-and-exponent-towers, lucas-legendre-and-ncr-mod-composite, inclusion-exclusion-and-counting-2, game-theory, matrix-exponentiation, geometry-basics, greedy-and-observations-1800, constructive-and-math-adhoc-1800, binary-search-and-two-pointers-1800, icpc-format-and-rules, team-roles-and-strategy, ladder-1700-1900
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: 2000+ ke range sawaal
 2. concept: Segment tree par descend
 3. concept: Merge sort tree: range me x se chhote kitne
 4. concept: Dynamic segment tree: 10^9 coordinates
 5. concept: Segment tree beats ki jhalak (chmin)
 6. concept: Memory budget
 7. example: Hal kiye udaharan (C++ aur Java)
 8. concept: Dry run: kadam-kadam (visual)
 9. note: C++ aur Java: kya alag hai
10. misconception: Galat-fehmi: 'dynamic segment tree ke liye pehle compress karna zaroori'
11. interview: Contest me kaise pehchaanein
12. summary: Saar aur revision card
C++ notes (Hinglish): Node pool arrays (L[], R[], sum[]); new se bacho.
Java notes (Hinglish): Node pool int arrays (L[], R[], sum[]) zaroori, objects se MLE/TLE; dynamic tree me q log C nodes pehle se gin kar array banao.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S11/merge-sort-tree-and-dynamic-segment-tree/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `persistent-segment-tree`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S11 · persistent-segment-tree
stage: S11, CP 3: Expert se Candidate Master (CF 1900-2200)
stage target: CF 1900-2200 (Expert → Candidate Master) · ICPC regional ke hard sawaal
module: s11-advanced-ds (module 1 of 7 in S11); curriculum title: Advanced data structures
placement.module (English, use exactly): Advanced data structures
chapter: persistent-segment-tree (chapter 2 of 8 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Persistent segment tree: versions, range k-th aur descend
position base: 100 (the lesson at position 100; its problems at 101-110, easiest first)
problems: 10 = L3 10 (hard)
problem positions by level: L3 at 101-110
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2000-2300 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): merge-sort-tree-and-dynamic-segment-tree
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- kth-call-in-tree (S5, L2): "Argument of the K-th Call in a Recursion" · topics: recursion · patterns: recursion-tree, leap-of-faith, call-count
- boss-chain-depths (S5, L2): "Depth of Every Employee Below Top Bosses" · topics: recursion, arrays · patterns: leap-of-faith, deep-recursion, memoization
- bead-necklace-count (S5, L2): "Count Red Beads in a Recursive String" · topics: recursion, divide-and-conquer · patterns: leap-of-faith, recursion-tree, halving, call-count
- stock-days-queries (S4, L2): "Sum of Running Totals over a Range" · topics: prefix-sums, arrays · patterns: range-sum-queries, prefix-of-prefix
- min-flips-sorted-signal (S4, L2): "Fewest Flips to Make a Binary String Sorted" · topics: prefix-sums, strings · patterns: prefix-count, split-point
- fair-removal-count (S4, L2): "Removals that Balance Odd and Even Positions" · topics: prefix-sums, arrays · patterns: prefix-sum-by-parity, remove-one-element, split-left-right
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Path copying se har update par sirf log n naye nodes banana
- root[i] versions ke saath purane version par query karna
- Do versions ke farq se range k-th smallest nikaalna
- Persistent tree par descend karna
lesson: about 2,300 words of English and as many of Hinglish; 12 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: purane versions par query
 2. concept: Path copying
 3. concept: Versions ka array: root[i]
 4. concept: Range k-th smallest (do versions ka farq)
 5. concept: Persistent tree par descend
 6. concept: Memory budget: n log n nodes
 7. example: Hal kiye udaharan (C++ aur Java)
 8. concept: Dry run: kadam-kadam (visual)
 9. note: C++ aur Java: kya alag hai
10. misconception: Galat-fehmi: 'persistent = har version ki poori copy'
11. interview: Contest me kaise pehchaanein
12. summary: Saar aur revision card
C++ notes (Hinglish): Node pool arrays (L[], R[], sum[]); new se bacho.
Java notes (Hinglish): Node pool int arrays zaroori (objects se MLE/TLE); 2·10^5 × 20 nodes ≈ 4·10^6 entries har array me.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S11/persistent-segment-tree/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `treaps-and-implicit-keys`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S11 · treaps-and-implicit-keys
stage: S11, CP 3: Expert se Candidate Master (CF 1900-2200)
stage target: CF 1900-2200 (Expert → Candidate Master) · ICPC regional ke hard sawaal
module: s11-advanced-ds (module 1 of 7 in S11); curriculum title: Advanced data structures
placement.module (English, use exactly): Advanced data structures
chapter: treaps-and-implicit-keys (chapter 3 of 8 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Treap aur implicit treap: split/merge se array operations
position base: 200 (the lesson at position 200; its problems at 201-209, easiest first)
problems: 9 = L3 9 (hard)
problem positions by level: L3 at 201-209
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2000-2300 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): segment-tree-lazy-propagation, ordered-sets-as-balanced-bst
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- retiring-room-nearest-wanted-number-queue (S6, L3): "Assign the Closest Free Room in Arrival Order" · topics: ordered-set, heaps, simulation · patterns: ordered-set, min-heap, event-simulation
- forest-guard-stretches-pieces-and-share (S6, L3): "Count Pieces After Each Range Reassignment" · topics: ordered-map, intervals · patterns: interval-map, split-and-merge, amortised-erase
- honey-bonus-total-of-top-third (S6, L2): "Running Sum of the Heaviest Third" · topics: ordered-set, running-sum · patterns: two-multisets, rebalance, running-sum
- water-joints-largest-unbroken-branch (S6, L2): "Largest BST Subtree with Consecutive Values" · topics: trees, binary-search-tree · patterns: postorder-summary, bst-validation
- highway-shuttle-covers-most-villages (S6, L2): "Most BST Values Within a Range of Width D" · topics: trees, binary-search-tree, sliding-window · patterns: inorder-traversal, sliding-window
- workshop-rack-one-wrong-stamp (S6, L2): "Which Single Node Change Can Repair a BST" · topics: trees, binary-search-tree · patterns: inorder-traversal, one-change-repair
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Treap ka split/merge likh sakta hai
- Implicit treap se array me insert, delete aur range reverse kar sakta hai
- C++ pb_ds aur Java treap se order statistics de sakta hai
- Random priority se depth O(log n) kyun hai samjha sakta hai
lesson: about 2,400 words of English and as many of Hinglish; 12 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: jab array beech me badle
 2. concept: Treap = BST + heap
 3. concept: split aur merge
 4. concept: Insert, erase, k-th
 5. concept: Implicit treap: index se split
 6. concept: Range reverse, range sum
 7. example: Hal kiye udaharan (C++ aur Java)
 8. concept: Dry run: kadam-kadam (visual)
 9. note: C++ aur Java: kya alag hai
10. misconception: Galat-fehmi: 'treap ka worst case O(n) hota hai'
11. interview: Contest me kaise pehchaanein
12. summary: Saar aur revision card
C++ notes (Hinglish): Array-based nodes + mt19937 priorities; pb_ds sirf order statistics ke liye.
Java notes (Hinglish): Array-based treap (int[] l, r, pri, size) Java ka ordered set; split/merge recursive depth ~log n (safe).
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S11/treaps-and-implicit-keys/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `sqrt-decomposition-and-mo`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S11 · sqrt-decomposition-and-mo
stage: S11, CP 3: Expert se Candidate Master (CF 1900-2200)
stage target: CF 1900-2200 (Expert → Candidate Master) · ICPC regional ke hard sawaal
module: s11-advanced-ds (module 1 of 7 in S11); curriculum title: Advanced data structures
placement.module (English, use exactly): Advanced data structures
chapter: sqrt-decomposition-and-mo (chapter 4 of 8 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Sqrt decomposition aur Mo's algorithm
position base: 300 (the lesson at position 300; its problems at 301-312, easiest first)
problems: 12 = L3 12 (hard)
problem positions by level: L3 at 301-312
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1800-2200 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): offline-queries, constant-factor-and-java-performance, euler-tour-and-subtree-queries
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- anagram-window-count (S3, L2): "Find All Anagram Windows of a Word" · topics: hashing, strings, sliding-window · patterns: fixed-window, count-array, matched-counter
- two-pair-sum-exists (S3, L2): "Find Two Disjoint Pairs with Equal Sum" · topics: hashing, arrays · patterns: pair-sum-map, first-occurrence, early-exit
- subarray-sum-count (S3, L2): "Count Subarrays with Sum Exactly K" · topics: hashing, arrays, prefix-sums · patterns: prefix-sum-count-map, count-earlier-matches
- stock-days-queries (S4, L2): "Sum of Running Totals over a Range" · topics: prefix-sums, arrays · patterns: range-sum-queries, prefix-of-prefix
- min-flips-sorted-signal (S4, L2): "Fewest Flips to Make a Binary String Sorted" · topics: prefix-sums, strings · patterns: prefix-count, split-point
- fair-removal-count (S4, L2): "Removals that Balance Odd and Even Positions" · topics: prefix-sums, arrays · patterns: prefix-sum-by-parity, remove-one-element, split-left-right
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Array ko √n blocks me baant kar update/query kar sakta hai
- Mo's algorithm se offline range queries O((n + q)√n) me kar sakta hai
- Block size chun kar constant factor sambhal sakta hai
- Sqrt heuristics (heavy/light groups) laga sakta hai
lesson: about 2,400 words of English and as many of Hinglish; 15 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: jab segment tree ka merge mushkil ho
 2. concept: Blocks: update aur query
 3. concept: Mo's algorithm: queries ka kram
 4. concept: add/remove functions
 5. concept: Block size aur odd-even trick
 6. concept: Sqrt heuristic: heavy vs light
 7. concept: Mo with updates: samay ka teesra dimension
 8. concept: Mo on trees: Euler tour se
 9. concept: Query sqrt-batching: har √q par rebuild
10. example: Hal kiye udaharan (C++ aur Java)
11. concept: Dry run: kadam-kadam (visual)
12. note: C++ aur Java: kya alag hai
13. misconception: Galat-fehmi: 'Mo online queries par bhi'
14. interview: Contest me kaise pehchaanein
15. summary: Saar aur revision card
C++ notes (Hinglish): add/remove inline functions, global count arrays.
Java notes (Hinglish): Mo me Java ka constant zyada: add/remove me sirf int arrays, koi object/boxing nahi; queries ko long key me pack karke sort.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S11/sqrt-decomposition-and-mo/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `cdq-divide-and-conquer`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S11 · cdq-divide-and-conquer
stage: S11, CP 3: Expert se Candidate Master (CF 1900-2200)
stage target: CF 1900-2200 (Expert → Candidate Master) · ICPC regional ke hard sawaal
module: s11-advanced-ds (module 1 of 7 in S11); curriculum title: Advanced data structures
placement.module (English, use exactly): Advanced data structures
chapter: cdq-divide-and-conquer (chapter 5 of 8 in this module)
chapter title in the curriculum (Hinglish; write your own English title): CDQ divide and conquer: 3D dominance aur offline timeline
position base: 400 (the lesson at position 400; its problems at 401-408, easiest first)
problems: 8 = L3 8 (hard)
problem positions by level: L3 at 401-408
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2000-2300 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): offline-queries, merge-sort-and-inversions
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- crossing-ropes-count (S5, L3): "Count Inversions After Each Swap" · topics: sorting, divide-and-conquer, recursion · patterns: inversion-count, count-during-merge, merge-sort
- merge-k-sorted-lists-small (S5, L2): "Merge K Sorted Lists in Pairwise Rounds" · topics: sorting, divide-and-conquer, recursion · patterns: merge-two-sorted, bottom-up-merge, merge-sort
- stable-marksheet-sort (S5, L2): "Stable Merit List by Total Marks" · topics: sorting, divide-and-conquer, recursion · patterns: merge-sort, merge-two-sorted, stable-sort
- kth-call-in-tree (S5, L2): "Argument of the K-th Call in a Recursion" · topics: recursion · patterns: recursion-tree, leap-of-faith, call-count
- boss-chain-depths (S5, L2): "Depth of Every Employee Below Top Bosses" · topics: recursion, arrays · patterns: leap-of-faith, deep-recursion, memoization
- bead-necklace-count (S5, L2): "Count Red Beads in a Recursive String" · topics: recursion, divide-and-conquer · patterns: leap-of-faith, recursion-tree, halving, call-count
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- 3D dominance counting CDQ + BIT se karna
- Insert/query timeline ko offline aadha-aadha todna
- CDQ ko DP transitions me lagane ki jhalak paana
lesson: about 2,200 words of English and as many of Hinglish; 10 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: teen dimension wali ginti offline
 2. concept: 3D dominance counting
 3. concept: Insert/query timeline ko offline todna
 4. concept: CDQ se DP transitions (jhalak)
 5. example: Hal kiye udaharan (C++ aur Java)
 6. concept: Dry run: kadam-kadam (visual)
 7. note: C++ aur Java: kya alag hai
 8. misconception: Galat-fehmi: 'CDQ online queries ke liye bhi chalta hai'
 9. interview: Contest me kaise pehchaanein
10. summary: Saar aur revision card
C++ notes (Hinglish): Merge step me stable merge; BIT ko har level ke baad sirf chhue indices par reset.
Java notes (Hinglish): Index arrays sort karo, objects nahi; BIT reset sirf chhue indices par.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S11/cdq-divide-and-conquer/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `weighted-and-parity-dsu`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S11 · weighted-and-parity-dsu
stage: S11, CP 3: Expert se Candidate Master (CF 1900-2200)
stage target: CF 1900-2200 (Expert → Candidate Master) · ICPC regional ke hard sawaal
module: s11-advanced-ds (module 1 of 7 in S11); curriculum title: Advanced data structures
placement.module (English, use exactly): Advanced data structures
chapter: weighted-and-parity-dsu (chapter 6 of 8 in this module)
chapter title in the curriculum (Hinglish; write your own English title): DSU II: weighted (potential) aur parity DSU
position base: 500 (the lesson at position 500; its problems at 501-506, easiest first)
problems: 6 = L3 6 (hard)
problem positions by level: L3 at 501-506
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1800-2200 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): disjoint-set-union
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- when-towers-lose-control-room (S6, L3): "When Each Node Loses Its Path to the Root" · topics: dsu, graphs · patterns: disjoint-set-union, offline-reverse, member-lists, deletion-to-insertion
- fest-teams-from-rumours (S6, L3): "Same or Different Teams from Online Rumours" · topics: dsu, math · patterns: disjoint-set-union, parity-dsu, bipartite-online, counting
- students-switching-project-groups (S6, L3): "Merge Groups and Move Single Members Out" · topics: dsu, data-structures · patterns: disjoint-set-union, fresh-node-deletion, component-sizes, component-count
- two-corridor-runs-before-the-bell (S6, L1): "Count Two-Edge Paths Within a Time Limit" · topics: graphs, sorting, two-pointers · patterns: adjacency-list, sort-each-list, two-pointers
- shutters-that-leave-one-way-out (S6, L1): "Count Degree-One Nodes After Each Edge Flip" · topics: graphs, matrices, simulation · patterns: adjacency-matrix, degree-count, incremental-update
- rooms-busier-than-their-neighbours (S6, L1): "Nodes with Degree Above Their Neighbours' Average" · topics: graphs, arrays · patterns: degree-count, adjacency-list, integer-comparison
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Weighted DSU (potential/difference) se relations maintain karna
- Parity DSU se odd cycle (bipartiteness) pakadna
- Find ke saath potential sahi update karna
- Contradiction wali query pehchaanna
lesson: about 2,000 words of English and as many of Hinglish; 11 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: DSU me rishte bhi rakhne hain
 2. concept: Weighted DSU: difference/potential
 3. concept: Parity DSU aur bipartiteness
 4. concept: Find ke saath potential update
 5. concept: Contradiction pakadna
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Galat-fehmi: 'path compression me potential update bhoolna chalega'
10. interview: Contest me kaise pehchaanein
11. summary: Saar aur revision card
C++ notes (Hinglish): pot[] long long; find iterative ho to potential jodne ka kram ulta mat karo.
Java notes (Hinglish): pot long[]; recursive find depth path compression se chhota, phir bhi iterative safe.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S11/weighted-and-parity-dsu/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `rollback-dsu-and-offline-connectivity`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S11 · rollback-dsu-and-offline-connectivity
stage: S11, CP 3: Expert se Candidate Master (CF 1900-2200)
stage target: CF 1900-2200 (Expert → Candidate Master) · ICPC regional ke hard sawaal
module: s11-advanced-ds (module 1 of 7 in S11); curriculum title: Advanced data structures
placement.module (English, use exactly): Advanced data structures
chapter: rollback-dsu-and-offline-connectivity (chapter 7 of 8 in this module)
chapter title in the curriculum (Hinglish; write your own English title): DSU III: ulta samay, rollback aur offline dynamic connectivity
position base: 600 (the lesson at position 600; its problems at 601-606, easiest first)
problems: 6 = L3 6 (hard)
problem positions by level: L3 at 601-606
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1900-2300 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): weighted-and-parity-dsu, offline-queries
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- when-towers-lose-control-room (S6, L3): "When Each Node Loses Its Path to the Root" · topics: dsu, graphs · patterns: disjoint-set-union, offline-reverse, member-lists, deletion-to-insertion
- fest-teams-from-rumours (S6, L3): "Same or Different Teams from Online Rumours" · topics: dsu, math · patterns: disjoint-set-union, parity-dsu, bipartite-online, counting
- students-switching-project-groups (S6, L3): "Merge Groups and Move Single Members Out" · topics: dsu, data-structures · patterns: disjoint-set-union, fresh-node-deletion, component-sizes, component-count
- two-corridor-runs-before-the-bell (S6, L1): "Count Two-Edge Paths Within a Time Limit" · topics: graphs, sorting, two-pointers · patterns: adjacency-list, sort-each-list, two-pointers
- shutters-that-leave-one-way-out (S6, L1): "Count Degree-One Nodes After Each Edge Flip" · topics: graphs, matrices, simulation · patterns: adjacency-matrix, degree-count, incremental-update
- rooms-busier-than-their-neighbours (S6, L1): "Nodes with Degree Above Their Neighbours' Average" · topics: graphs, arrays · patterns: degree-count, adjacency-list, integer-comparison
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Deletions ko ulta samay me additions bana kar DSU se hal karna
- Rollback DSU (bina path compression, union by size) likhna
- Segment tree over time se offline dynamic connectivity karna
lesson: about 2,200 words of English and as many of Hinglish; 10 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: edges hatani bhi hain
 2. concept: Ulta samay: deletions ko additions banao
 3. concept: Rollback DSU (bina path compression)
 4. concept: Segment tree over time
 5. example: Hal kiye udaharan (C++ aur Java)
 6. concept: Dry run: kadam-kadam (visual)
 7. note: C++ aur Java: kya alag hai
 8. misconception: Galat-fehmi: 'rollback me path compression chalega'
 9. interview: Contest me kaise pehchaanein
10. summary: Saar aur revision card
C++ notes (Hinglish): Rollback stack vector<pair<int,int>>; union by size zaroori.
Java notes (Hinglish): Rollback stack int[] me; recursive segment tree over time depth log q (safe).
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S11/rollback-dsu-and-offline-connectivity/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `small-to-large-and-dsu-on-tree`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S11 · small-to-large-and-dsu-on-tree
stage: S11, CP 3: Expert se Candidate Master (CF 1900-2200)
stage target: CF 1900-2200 (Expert → Candidate Master) · ICPC regional ke hard sawaal
module: s11-advanced-ds (module 1 of 7 in S11); curriculum title: Advanced data structures
placement.module (English, use exactly): Advanced data structures
chapter: small-to-large-and-dsu-on-tree (chapter 8 of 8 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Small-to-large merging aur DSU on tree
position base: 700 (the lesson at position 700; its problems at 701-710, easiest first)
problems: 10 = L3 10 (hard)
problem positions by level: L3 at 701-710
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1900-2200 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): euler-tour-and-subtree-queries
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- trolley-visits-listed-stations-any-end (S6, L3): "Shortest Walk Visiting All Listed Tree Nodes" · topics: trees, graphs · patterns: union-of-paths, parent-map, leave-the-longest-way-open
- whistle-relay-from-many-towers (S6, L3): "Farthest Distance from Each Queried Tree Node" · topics: trees, graphs · patterns: tree-diameter-ends, eccentricity, offline-queries
- three-sisters-least-travel-house (S6, L2): "Meeting Node with the Smallest Total Distance to Three" · topics: trees, recursion · patterns: median-of-three, lowest-common-ancestor, tree-distance
- shared-trench-from-any-substation (S6, L3): "Shared Length of Two Tree Paths from One Source" · topics: trees, graphs · patterns: lowest-common-ancestor, binary-lifting, tree-distance
- headworks-site-with-least-relining (S6, L3): "Best Root with the Fewest Edge Metres Reversed" · topics: trees, graphs, dynamic-programming · patterns: rerooting, edge-direction
- longest-test-route-one-old-cable (S6, L2): "Longest Tree Path with at Most One Old Edge" · topics: trees, graphs, dynamic-programming · patterns: tree-dp, tree-diameter
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Chhote set ko bade me jod kar O(n log n) (ya log²) ka proof de sakta hai
- Subtree me distinct rang jaise sawaal small-to-large se hal kar sakta hai
- DSU on tree (sack) heavy child ke saath likh sakta hai
- Bata sakta hai ki kab Euler tour + offline behtar hai
lesson: about 2,200 words of English and as many of Hinglish; 11 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: subtree ke 'set' sawaal
 2. concept: Small-to-large: har element log n baar move
 3. concept: map/set merge
 4. concept: DSU on tree (sack)
 5. concept: Euler tour se tulna
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Galat-fehmi: 'swap karna copy karna hai'
10. interview: Contest me kaise pehchaanein
11. summary: Saar aur revision card
C++ notes (Hinglish): swap(set a, set b) O(1); merge ke baad chhote ko clear.
Java notes (Hinglish): Reference swap (O(1)); HashMap merge me boxing dheema: sack + int count array behtar.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S11/small-to-large-and-dsu-on-tree/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

### S11 module 2: Advanced trees (`s11-advanced-trees`)

#### `heavy-light-decomposition`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S11 · heavy-light-decomposition
stage: S11, CP 3: Expert se Candidate Master (CF 1900-2200)
stage target: CF 1900-2200 (Expert → Candidate Master) · ICPC regional ke hard sawaal
module: s11-advanced-trees (module 2 of 7 in S11); curriculum title: Advanced trees
placement.module (English, use exactly): Advanced trees
chapter: heavy-light-decomposition (chapter 1 of 3 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Heavy-light decomposition: path queries log² n me
position base: 0 (the lesson at position 0; its problems at 1-9, easiest first)
problems: 9 = L3 9 (hard)
problem positions by level: L3 at 1-9
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2000-2300 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): segment-tree-lazy-propagation, lca-and-binary-lifting
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- trolley-visits-listed-stations-any-end (S6, L3): "Shortest Walk Visiting All Listed Tree Nodes" · topics: trees, graphs · patterns: union-of-paths, parent-map, leave-the-longest-way-open
- whistle-relay-from-many-towers (S6, L3): "Farthest Distance from Each Queried Tree Node" · topics: trees, graphs · patterns: tree-diameter-ends, eccentricity, offline-queries
- three-sisters-least-travel-house (S6, L2): "Meeting Node with the Smallest Total Distance to Three" · topics: trees, recursion · patterns: median-of-three, lowest-common-ancestor, tree-distance
- shared-trench-from-any-substation (S6, L3): "Shared Length of Two Tree Paths from One Source" · topics: trees, graphs · patterns: lowest-common-ancestor, binary-lifting, tree-distance
- headworks-site-with-least-relining (S6, L3): "Best Root with the Fewest Edge Metres Reversed" · topics: trees, graphs, dynamic-programming · patterns: rerooting, edge-direction
- longest-test-route-one-old-cable (S6, L2): "Longest Tree Path with at Most One Old Edge" · topics: trees, graphs, dynamic-programming · patterns: tree-dp, tree-diameter
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Tree ko heavy paths me tod kar path ko O(log n) segments me badal sakta hai
- Path update/query segment tree se kar sakta hai
- Subtree aur path dono queries ek hi order me sambhal sakta hai
- Edge values ko node par shift karne ka trick jaanta hai
lesson: about 2,400 words of English and as many of Hinglish; 12 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: path par range query
 2. concept: Heavy child aur heavy paths
 3. concept: pos[] aur head[] banana
 4. concept: Path query: head se jump
 5. concept: Subtree + path saath
 6. concept: Edge weights
 7. example: Hal kiye udaharan (C++ aur Java)
 8. concept: Dry run: kadam-kadam (visual)
 9. note: C++ aur Java: kya alag hai
10. misconception: Galat-fehmi: 'HLD aur LCA ek hi cheez hain'
11. interview: Contest me kaise pehchaanein
12. summary: Saar aur revision card
C++ notes (Hinglish): Do DFS (size, decompose); recursion depth line tree par dhyan.
Java notes (Hinglish): Dono DFS iterative (BFS order se size, phir explicit stack se decompose).
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S11/heavy-light-decomposition/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `centroid-decomposition`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S11 · centroid-decomposition
stage: S11, CP 3: Expert se Candidate Master (CF 1900-2200)
stage target: CF 1900-2200 (Expert → Candidate Master) · ICPC regional ke hard sawaal
module: s11-advanced-trees (module 2 of 7 in S11); curriculum title: Advanced trees
placement.module (English, use exactly): Advanced trees
chapter: centroid-decomposition (chapter 2 of 3 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Centroid decomposition: saare paths ka hisaab
position base: 100 (the lesson at position 100; its problems at 101-109, easiest first)
problems: 9 = L3 9 (hard)
problem positions by level: L3 at 101-109
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2000-2300 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): tree-dp-and-rerooting
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- pottery-channels-one-free-reversal (S7, L3): "Best Tree Root to Reverse Edges with One Free" · topics: trees, dynamic-programming · patterns: rerooting, subtree-dp
- theatre-aisle-guards-marked-spots (S7, L3): "Cheapest Guards to Watch Marked Tree Nodes" · topics: trees, dynamic-programming · patterns: tree-dp, dominating-set, state-per-node
- single-summit-trek-most-camps (S7, L3): "Longest Tree Path That Rises Then Falls" · topics: trees, dynamic-programming · patterns: tree-dp, diameter, state-per-node
- shared-trench-from-any-substation (S6, L3): "Shared Length of Two Tree Paths from One Source" · topics: trees, graphs · patterns: lowest-common-ancestor, binary-lifting, tree-distance
- headworks-site-with-least-relining (S6, L3): "Best Root with the Fewest Edge Metres Reversed" · topics: trees, graphs, dynamic-programming · patterns: rerooting, edge-direction
- longest-test-route-one-old-cable (S6, L2): "Longest Tree Path with at Most One Old Edge" · topics: trees, graphs, dynamic-programming · patterns: tree-dp, tree-diameter
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Centroid dhoondh kar tree ko recursively tod sakta hai
- Saare paths ko 'centroid se guzarne wale' me baant kar gin sakta hai
- Centroid tree par 'sabse paas marked node' queries kar sakta hai
- O(n log n) / O(n log² n) ka proof samjha sakta hai
lesson: about 2,400 words of English and as many of Hinglish; 11 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: tree ke saare paths
 2. concept: Centroid kya hai, hamesha kyun milta hai
 3. concept: Decomposition
 4. concept: Centroid se path counting
 5. concept: Centroid tree queries
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Galat-fehmi: 'centroid = root'
10. interview: Contest me kaise pehchaanein
11. summary: Saar aur revision card
C++ notes (Hinglish): removed[] array; har level par size DFS dobara.
Java notes (Hinglish): Centroid recursion depth log n (safe) par andar ka size DFS iterative rakho.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S11/centroid-decomposition/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `virtual-tree-and-tree-hashing`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S11 · virtual-tree-and-tree-hashing
stage: S11, CP 3: Expert se Candidate Master (CF 1900-2200)
stage target: CF 1900-2200 (Expert → Candidate Master) · ICPC regional ke hard sawaal
module: s11-advanced-trees (module 2 of 7 in S11); curriculum title: Advanced trees
placement.module (English, use exactly): Advanced trees
chapter: virtual-tree-and-tree-hashing (chapter 3 of 3 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Virtual tree aur tree hashing: k khaas nodes aur isomorphism
position base: 200 (the lesson at position 200; its problems at 201-209, easiest first)
problems: 9 = L3 9 (hard)
problem positions by level: L3 at 201-209
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2000-2300 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): lca-and-binary-lifting, euler-tour-and-subtree-queries, string-hashing
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- trolley-visits-listed-stations-any-end (S6, L3): "Shortest Walk Visiting All Listed Tree Nodes" · topics: trees, graphs · patterns: union-of-paths, parent-map, leave-the-longest-way-open
- whistle-relay-from-many-towers (S6, L3): "Farthest Distance from Each Queried Tree Node" · topics: trees, graphs · patterns: tree-diameter-ends, eccentricity, offline-queries
- three-sisters-least-travel-house (S6, L2): "Meeting Node with the Smallest Total Distance to Three" · topics: trees, recursion · patterns: median-of-three, lowest-common-ancestor, tree-distance
- shared-trench-from-any-substation (S6, L3): "Shared Length of Two Tree Paths from One Source" · topics: trees, graphs · patterns: lowest-common-ancestor, binary-lifting, tree-distance
- headworks-site-with-least-relining (S6, L3): "Best Root with the Fewest Edge Metres Reversed" · topics: trees, graphs, dynamic-programming · patterns: rerooting, edge-direction
- longest-test-route-one-old-cable (S6, L2): "Longest Tree Path with at Most One Old Edge" · topics: trees, graphs, dynamic-programming · patterns: tree-dp, tree-diameter
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- tin se sort + LCA se virtual tree banana
- Har query par O(k log k) me virtual tree par DP karna
- Rooted aur unrooted tree isomorphism AHU ya random hashing (centre se) se jaanchna
lesson: about 2,200 words of English and as many of Hinglish; 10 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: har query me sirf k khaas nodes
 2. concept: Virtual tree: tin se sort + LCA
 3. concept: Har query par O(k log k) DP
 4. concept: Rooted/unrooted tree isomorphism: AHU aur random hashing (centre se)
 5. example: Hal kiye udaharan (C++ aur Java)
 6. concept: Dry run: kadam-kadam (visual)
 7. note: C++ aur Java: kya alag hai
 8. misconception: Galat-fehmi: 'har query par poore tree par DP chalega'
 9. interview: Contest me kaise pehchaanein
10. summary: Saar aur revision card
C++ notes (Hinglish): Stack se virtual tree O(k); hashing ke liye random 64-bit multiplier (mt19937_64).
Java notes (Hinglish): Virtual tree ke edges reuse hone wale int[] me, har query ke baad sirf chhue nodes reset.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S11/virtual-tree-and-tree-hashing/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

### S11 module 3: DP optimizations (`s11-dp-optimizations`)

#### `convex-hull-trick-and-li-chao`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S11 · convex-hull-trick-and-li-chao
stage: S11, CP 3: Expert se Candidate Master (CF 1900-2200)
stage target: CF 1900-2200 (Expert → Candidate Master) · ICPC regional ke hard sawaal
module: s11-dp-optimizations (module 3 of 7 in S11); curriculum title: DP optimizations
placement.module (English, use exactly): DP optimizations
chapter: convex-hull-trick-and-li-chao (chapter 1 of 6 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Convex hull trick aur Li Chao tree
position base: 0 (the lesson at position 0; its problems at 1-10, easiest first)
problems: 10 = L3 9 (hard) · L4 1 (hard)
problem positions by level: L3 at 1-9 · L4 at 10
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2000-2400 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): dp-with-data-structures, geometry-basics, big-integers-and-precision
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- handshakes-big (S1, L1): "Count Handshakes Among a Huge Group" · topics: integer-overflow, math, arithmetic · patterns: closed-form-formula, multiply-before-divide, choose-type-by-range
- chessboard-squares-big (S1, L1): "Count All Squares on an N by N Board" · topics: integer-overflow, math, arithmetic · patterns: closed-form-formula, multiply-before-divide, choose-type-by-range
- product-mod-billion (S1, L0): "Remainder of a Large Product" · topics: integer-overflow, modulo, arithmetic · patterns: choose-type-by-range, mod-of-product
- exact-ratio-standings (S3, L2): "Rank Clubs by Exact Win Ratio" · topics: sorting, math · patterns: custom-comparator, cross-multiplication, multi-key-sort
- weighted-job-order (S3, L2): "Order Jobs to Minimise the Total Weighted Penalty" · topics: sorting, greedy, math · patterns: exchange-argument, custom-comparator, cross-multiplication
- word-frequency-rank (S3, L1): "Rank Words by How Often They Appear" · topics: sorting, strings, counting · patterns: sort-then-count-runs, custom-comparator
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- dp[i] = min(m_j · x_i + c_j) ko lines ka sawaal bana sakta hai
- Monotone slopes ke saath deque CHT likh sakta hai
- Li Chao tree se kisi bhi kram me lines/queries sambhal sakta hai
- Overflow (slope × x) ka dhyan rakh sakta hai
lesson: about 2,500 words of English and as many of Hinglish; 11 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: O(n²) DP ka line wala roop
 2. concept: Transition ko line me likhna
 3. concept: Lower envelope aur deque CHT
 4. concept: Li Chao tree
 5. concept: Overflow aur intersection compare
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Galat-fehmi: 'CHT har min/max DP par lagta hai'
10. interview: Contest me kaise pehchaanein
11. summary: Saar aur revision card
C++ notes (Hinglish): Intersection compare me __int128 cross-multiply.
Java notes (Hinglish): Cross-multiply 64-bit paar ho to Math.multiplyHigh ya Li Chao (jisme sirf evaluate, compare nahi); Li Chao arrays se.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S11/convex-hull-trick-and-li-chao/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `divide-and-conquer-dp`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S11 · divide-and-conquer-dp
stage: S11, CP 3: Expert se Candidate Master (CF 1900-2200)
stage target: CF 1900-2200 (Expert → Candidate Master) · ICPC regional ke hard sawaal
module: s11-dp-optimizations (module 3 of 7 in S11); curriculum title: DP optimizations
placement.module (English, use exactly): DP optimizations
chapter: divide-and-conquer-dp (chapter 2 of 6 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Divide-and-conquer DP: opt monotone ho to
position base: 100 (the lesson at position 100; its problems at 101-108, easiest first)
problems: 8 = L3 7 (hard) · L4 1 (hard)
problem positions by level: L3 at 101-107 · L4 at 108
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2000-2400 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): dp-with-data-structures, dp-intervals
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- cricket-circle-merge-gap-cost (S7, L3): "Merge Adjacent Groups in a Circle at Least Cost" · topics: dynamic-programming · patterns: interval-dp, circular-interval, merge-cost
- wedding-table-exact-ribbons (S7, L3): "Best Exactly k Non-Crossing Pairs Around a Circle" · topics: dynamic-programming · patterns: interval-dp, non-crossing-pairs, count-in-state
- boat-nets-current-spoil-least (S7, L3): "Visit All Points with Least Waiting Loss" · topics: dynamic-programming · patterns: interval-dp, two-ended-state
- travel-kth-longest-tour (S7, L3): "K-th Smallest Longest Common Subsequence" · topics: dynamic-programming, strings · patterns: two-string-dp, counting-distinct, kth-lexicographic
- border-beads-mirror-through-each (S7, L3): "Longest Palindromic Subsequence Through Each Position" · topics: dynamic-programming, strings · patterns: interval-dp, lcs-with-reverse, inside-outside
- festival-garland-count-shortest (S7, L2): "Count the Shortest Common Supersequences" · topics: dynamic-programming, strings · patterns: two-string-dp, counting, shortest-common-supersequence
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- opt(i) monotone ho to D&C DP se O(k · n log n) karna
- Cost prefix sums ya chalte pointers se O(1) laana
- Chhote n par brute se monotonicity jaanchna
lesson: about 2,200 words of English and as many of Hinglish; 11 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: 2000+ ke partition DP
 2. concept: opt monotonicity
 3. concept: D&C DP: compute(l, r, optl, optr)
 4. concept: Cost: prefix sums ya chalte pointers
 5. concept: Brute se monotonicity jaancho
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Galat-fehmi: 'saare partition DP me opt monotone hota hai'
10. interview: Contest me kaise pehchaanein
11. summary: Saar aur revision card
C++ notes (Hinglish): Cost function O(1) (prefix sums) zaroori; recursion depth log n.
Java notes (Hinglish): Cost function inline static method; long[] prev/cur rows.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S11/divide-and-conquer-dp/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `knuth-and-aliens-trick`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S11 · knuth-and-aliens-trick
stage: S11, CP 3: Expert se Candidate Master (CF 1900-2200)
stage target: CF 1900-2200 (Expert → Candidate Master) · ICPC regional ke hard sawaal
module: s11-dp-optimizations (module 3 of 7 in S11); curriculum title: DP optimizations
placement.module (English, use exactly): DP optimizations
chapter: knuth-and-aliens-trick (chapter 3 of 6 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Knuth optimization aur Aliens (WQS) trick
position base: 200 (the lesson at position 200; its problems at 201-208, easiest first)
problems: 8 = L3 7 (hard) · L4 1 (hard)
problem positions by level: L3 at 201-207 · L4 at 208
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2100-2400 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): divide-and-conquer-dp
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- cricket-circle-merge-gap-cost (S7, L3): "Merge Adjacent Groups in a Circle at Least Cost" · topics: dynamic-programming · patterns: interval-dp, circular-interval, merge-cost
- wedding-table-exact-ribbons (S7, L3): "Best Exactly k Non-Crossing Pairs Around a Circle" · topics: dynamic-programming · patterns: interval-dp, non-crossing-pairs, count-in-state
- boat-nets-current-spoil-least (S7, L3): "Visit All Points with Least Waiting Loss" · topics: dynamic-programming · patterns: interval-dp, two-ended-state
- travel-kth-longest-tour (S7, L3): "K-th Smallest Longest Common Subsequence" · topics: dynamic-programming, strings · patterns: two-string-dp, counting-distinct, kth-lexicographic
- border-beads-mirror-through-each (S7, L3): "Longest Palindromic Subsequence Through Each Position" · topics: dynamic-programming, strings · patterns: interval-dp, lcs-with-reverse, inside-outside
- festival-garland-count-shortest (S7, L2): "Count the Shortest Common Supersequences" · topics: dynamic-programming, strings · patterns: two-string-dp, counting, shortest-common-supersequence
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Knuth optimization se interval DP O(n²) karna
- Quadrangle inequality ko intuition se pehchaanna
- 'Exactly k groups' ko lambda (Aliens/WQS) binary search se hatana
- Convexity brute se jaanchna aur ties ka dhyaan rakhna
lesson: about 2,300 words of English and as many of Hinglish; 12 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: interval DP aur 'exactly k' ko tez karna
 2. concept: Knuth optimization: interval DP O(n²)
 3. concept: Quadrangle inequality ki jhalak
 4. concept: Aliens trick (WQS): lambda par binary search
 5. concept: Convexity brute se jaancho
 6. concept: Ties aur integer lambda ka jaal
 7. example: Hal kiye udaharan (C++ aur Java)
 8. concept: Dry run: kadam-kadam (visual)
 9. note: C++ aur Java: kya alag hai
10. misconception: Galat-fehmi: 'Aliens trick har k wale DP par chalti hai'
11. interview: Contest me kaise pehchaanein
12. summary: Saar aur revision card
C++ notes (Hinglish): opt[i][j] table int; lambda integer rakho, ties me sabse chhota count lo.
Java notes (Hinglish): opt int[][]; dp long[][]; lambda long.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S11/knuth-and-aliens-trick/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `slope-trick-basics`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S11 · slope-trick-basics
stage: S11, CP 3: Expert se Candidate Master (CF 1900-2200)
stage target: CF 1900-2200 (Expert → Candidate Master) · ICPC regional ke hard sawaal
module: s11-dp-optimizations (module 3 of 7 in S11); curriculum title: DP optimizations
placement.module (English, use exactly): DP optimizations
chapter: slope-trick-basics (chapter 4 of 6 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Slope trick: convex piecewise-linear DP heaps se
position base: 300 (the lesson at position 300; its problems at 301-308, easiest first)
problems: 8 = L3 7 (hard) · L4 1 (hard)
problem positions by level: L3 at 301-307 · L4 at 308
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2100-2400 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): convex-hull-trick-and-li-chao, priority-queue-patterns, dp-with-data-structures
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- repair-desk-urgent-first (S5, L3): "Preemptive Priority Scheduling on One Desk" · topics: heap, simulation, sorting · patterns: event-simulation, greedy-with-heap
- bank-flow-window-median (S5, L3): "Median of Every Window of K Days" · topics: heap, arrays, sliding-window · patterns: two-heaps, running-median, lazy-deletion
- haveli-roof-rainwater (S5, L3): "Trap Rain Water on a 2D Height Grid" · topics: heap, matrix, graphs · patterns: greedy-with-heap
- last-stone-heap (S3, L1): "Weight Left After Smashing the Two Heaviest" · topics: heap, priority-queue, simulation · patterns: repeated-max-extraction
- merge-sorted-streams (S3, L1): "Merge Many Sorted Lists Into One" · topics: heap, priority-queue, merging · patterns: k-way-merge
- rotate-queue-k (S3, L1): "Run Rotate, Remove and Add Commands on a Queue" · topics: queue, deque, simulation · patterns: rotation-mod-size
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Convex piecewise-linear function ko breakpoints se rakhna
- Do heaps (left aur right breakpoints) se function maintain karna
- +|x − a|, prefix min aur shift (lazy) operations lagana
- Array ko non-decreasing banane ka min kharch nikaalna
lesson: about 2,200 words of English and as many of Hinglish; 12 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: 'array ko monotone banane ka min kharch'
 2. concept: Convex piecewise-linear function ko breakpoints se rakhna
 3. concept: Do heaps: left aur right breakpoints
 4. concept: Operations: +|x-a|, prefix min, shift (lazy)
 5. concept: Archetype: array ko non-decreasing banane ka min kharch
 6. concept: Answer kaise nikaalein
 7. example: Hal kiye udaharan (C++ aur Java)
 8. concept: Dry run: kadam-kadam (visual)
 9. note: C++ aur Java: kya alag hai
10. misconception: Galat-fehmi: 'slope trick sirf ek khaas sawaal ki trick hai'
11. interview: Contest me kaise pehchaanein
12. summary: Saar aur revision card
C++ notes (Hinglish): priority_queue + lazy offset (addL, addR); min value alag variable me jodte jao.
Java notes (Hinglish): PriorityQueue<Long> boxing dheema: apna long[] heap likho; lazy offset long.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S11/slope-trick-basics/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `sos-dp`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S11 · sos-dp
stage: S11, CP 3: Expert se Candidate Master (CF 1900-2200)
stage target: CF 1900-2200 (Expert → Candidate Master) · ICPC regional ke hard sawaal
module: s11-dp-optimizations (module 3 of 7 in S11); curriculum title: DP optimizations
placement.module (English, use exactly): DP optimizations
chapter: sos-dp (chapter 5 of 6 in this module)
chapter title in the curriculum (Hinglish; write your own English title): SOS DP: subsets ka jod aur bitmask transforms
position base: 400 (the lesson at position 400; its problems at 401-408, easiest first)
problems: 8 = L3 8 (hard)
problem positions by level: L3 at 401-408
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2000-2300 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): bitmask-dp
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- wedding-cards-two-cousins (S7, L3): "Split Houses Between Two Riders to Finish Early" · topics: bit-manipulation, dynamic-programming, graphs · patterns: bitmask-dp, two-route-split
- exam-days-hall-rent-longest (S7, L3): "Schedule Clashing Exams with the Least Hall Rent" · topics: bit-manipulation, dynamic-programming · patterns: bitmask-dp, submask-partition
- fishing-boats-in-queue-crates (S7, L3): "Fewest Queued Boats Needed to Carry All Crates" · topics: bit-manipulation, dynamic-programming, greedy · patterns: bitmask-dp, best-pair-state
- farm-machines-and-their-attachments (S7, L3): "Knapsack Where Add-ons Need Their Main Item" · topics: dynamic-programming, arrays · patterns: knapsack-01, dependent-items
- mela-profit-if-one-vendor-leaves (S7, L3): "Knapsack Answer with Each Item Removed in Turn" · topics: dynamic-programming, arrays · patterns: knapsack-01, prefix-suffix-dp
- two-suitcases-for-the-trip-home (S7, L2): "Knapsack with Two Bags" · topics: dynamic-programming, arrays · patterns: knapsack-01, two-bags
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Har mask ke saare submasks ka jod O(2^n · n) me nikal sakta hai
- Superset sums aur ulta (Möbius) transform kar sakta hai
- AND/OR pairs ke counting sawaal SOS se hal kar sakta hai
- XOR transform (FWHT) ki jhalak jaanta hai
lesson: about 2,200 words of English and as many of Hinglish; 11 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: 3^n se 2^n · n
 2. concept: Har bit ek dimension
 3. concept: Subset sum transform
 4. concept: Superset aur inverse
 5. concept: AND/OR counting
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Galat-fehmi: 'loop ka kram (bit bahar) se farq nahi'
10. interview: Contest me kaise pehchaanein
11. summary: Saar aur revision card
C++ notes (Hinglish): int f[1 << 20] global; bit loop bahar, mask andar.
Java notes (Hinglish): int[1 << 20] (4 MB) theek; wahi loop kram.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S11/sos-dp/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `advanced-dp-states`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S11 · advanced-dp-states
stage: S11, CP 3: Expert se Candidate Master (CF 1900-2200)
stage target: CF 1900-2200 (Expert → Candidate Master) · ICPC regional ke hard sawaal
module: s11-dp-optimizations (module 3 of 7 in S11); curriculum title: DP optimizations
placement.module (English, use exactly): DP optimizations
chapter: advanced-dp-states (chapter 6 of 6 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Advanced DP states: broken profile, insertion DP, ordering, contribution
position base: 500 (the lesson at position 500; its problems at 501-516, easiest first)
problems: 16 = L3 15 (hard) · L4 1 (hard)
problem positions by level: L3 at 501-515 · L4 at 516
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2000-2400 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): bitmask-dp, digit-dp
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- wedding-cards-two-cousins (S7, L3): "Split Houses Between Two Riders to Finish Early" · topics: bit-manipulation, dynamic-programming, graphs · patterns: bitmask-dp, two-route-split
- exam-days-hall-rent-longest (S7, L3): "Schedule Clashing Exams with the Least Hall Rent" · topics: bit-manipulation, dynamic-programming · patterns: bitmask-dp, submask-partition
- fishing-boats-in-queue-crates (S7, L3): "Fewest Queued Boats Needed to Carry All Crates" · topics: bit-manipulation, dynamic-programming, greedy · patterns: bitmask-dp, best-pair-state
- theatre-show-jobs-no-chain-skips (S7, L3): "Jobs That Lie on Every Longest Chain" · topics: dynamic-programming, graphs, topological-sort · patterns: dag-longest-path, critical-path, sweep
- binding-volumes-never-thinner (S7, L3): "Count Splits into Blocks with Non-Decreasing Sums" · topics: dynamic-programming, prefix-sums, two-pointers · patterns: partition-dp, prefix-sum-dp, two-pointers, counting-dp
- bridge-walk-no-two-steep-legs (S7, L3): "Shortest Routes Without Two Steep Legs Together" · topics: dynamic-programming, graphs, shortest-paths · patterns: dag-dp, state-expansion, counting-paths, topological-order
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Grid tiling jaise sawaal broken profile DP se kar sakta hai
- Permutation ko insertion DP / connected components DP se gin sakta hai
- Exchange argument se pehle sort karke phir DP kar sakta hai
- Bade state ko symmetry ya observation se chhota kar sakta hai
lesson: about 2,400 words of English and as many of Hinglish; 11 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: 2100+ par state hi problem hai
 2. concept: Broken profile DP
 3. concept: Insertion / components DP
 4. concept: Pehle sort, phir DP (exchange argument)
 5. concept: State chhota karne ke tareeke
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Galat-fehmi: 'zyada dimensions = zyada sahi'
10. interview: Contest me kaise pehchaanein
11. summary: Saar aur revision card
C++ notes (Hinglish): Rolling arrays (do layers) se memory; mod jodna har kadam.
Java notes (Hinglish): Rolling long[] layers; har layer ke liye new array mat banao, swap karo.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S11/advanced-dp-states/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

### S11 module 4: Graphs III (`s11-graphs-3`)

#### `max-flow-and-min-cut`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S11 · max-flow-and-min-cut
stage: S11, CP 3: Expert se Candidate Master (CF 1900-2200)
stage target: CF 1900-2200 (Expert → Candidate Master) · ICPC regional ke hard sawaal
module: s11-graphs-3 (module 4 of 7 in S11); curriculum title: Graphs III
placement.module (English, use exactly): Graphs III
chapter: max-flow-and-min-cut (chapter 1 of 6 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Max flow aur min cut (Dinic)
position base: 0 (the lesson at position 0; its problems at 1-14, easiest first)
problems: 14 = L3 13 (hard) · L4 1 (hard)
problem positions by level: L3 at 1-13 · L4 at 14
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2000-2400 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): bfs-and-dfs, shortest-path-tricks, constant-factor-and-java-performance
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- all-ferries-run-except-cancelled (S6, L2): "BFS Distances in the Complement of a Directed Graph" · topics: graphs, bfs · patterns: complement-graph, bfs-levels, unvisited-list
- one-way-boat-lines-fewest-boardings (S6, L2): "Fewest Boardings on One-Way Boat Lines" · topics: graphs, bfs · patterns: bfs-shortest-path, implicit-graph, visited-pruning
- cheapest-pass-within-ride-limit (S6, L2): "Smallest Maximum Edge Level Within K Rides" · topics: graphs, bfs, binary-search · patterns: binary-search-on-answer, bfs-shortest-path
- two-corridor-runs-before-the-bell (S6, L1): "Count Two-Edge Paths Within a Time Limit" · topics: graphs, sorting, two-pointers · patterns: adjacency-list, sort-each-list, two-pointers
- shutters-that-leave-one-way-out (S6, L1): "Count Degree-One Nodes After Each Edge Flip" · topics: graphs, matrices, simulation · patterns: adjacency-matrix, degree-count, incremental-update
- rooms-busier-than-their-neighbours (S6, L1): "Nodes with Degree Above Their Neighbours' Average" · topics: graphs, arrays · patterns: degree-count, adjacency-list, integer-comparison
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Residual graph aur augmenting path samjha sakta hai
- Dinic likh sakta hai aur uski complexity jaanta hai
- Max-flow min-cut theorem se cut nikal sakta hai
- Sawaal ko flow network me model kar sakta hai (node splitting, project selection)
lesson: about 2,500 words of English and as many of Hinglish; 14 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: ICPC ka favourite
 2. concept: Flow network, capacity, residual
 3. concept: Ford-Fulkerson aur Edmonds-Karp
 4. concept: Dinic: levels + blocking flow
 5. concept: Min cut nikalna
 6. concept: Modelling: node split, project selection, lower bounds ki jhalak
 7. concept: Lower bounds wala flow / circulation
 8. concept: Modelling drills: closure, node split, bipartite min cut
 9. example: Hal kiye udaharan (C++ aur Java)
10. concept: Dry run: kadam-kadam (visual)
11. note: C++ aur Java: kya alag hai
12. misconception: Galat-fehmi: 'reverse edge ki zaroorat nahi'
13. interview: Contest me kaise pehchaanein
14. summary: Saar aur revision card
C++ notes (Hinglish): Edge list struct {to, rev, cap}; Dinic ka DFS iterator (it[]) ke saath.
Java notes (Hinglish): Edge arrays (to[], cap[], nxt[]) + head[]; reverse edge = e ^ 1; objects se bacho.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S11/max-flow-and-min-cut/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `bipartite-matching-hall-and-konig`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S11 · bipartite-matching-hall-and-konig
stage: S11, CP 3: Expert se Candidate Master (CF 1900-2200)
stage target: CF 1900-2200 (Expert → Candidate Master) · ICPC regional ke hard sawaal
module: s11-graphs-3 (module 4 of 7 in S11); curriculum title: Graphs III
placement.module (English, use exactly): Graphs III
chapter: bipartite-matching-hall-and-konig (chapter 2 of 6 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Bipartite matching: Kuhn, Hopcroft-Karp, König, Hall aur path cover
position base: 100 (the lesson at position 100; its problems at 101-112, easiest first)
problems: 12 = L3 11 (hard) · L4 1 (hard)
problem positions by level: L3 at 101-111 · L4 at 112
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2000-2400 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): max-flow-and-min-cut, cycles-and-bipartite
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- close-one-lane-to-end-every-loop (S6, L3): "Remove One Directed Edge to Break All Cycles" · topics: graphs, depth-first-search, topological-sort · patterns: directed-cycle, cycle-extraction, in-degree-peeling
- peon-in-the-room-at-the-exact-minute (S6, L2): "Walk Ending at Node R at Time T" · topics: graphs, breadth-first-search · patterns: bfs-on-states, parity, odd-cycle
- shortest-courier-round-from-the-depot (S6, L2): "Shortest Cycle Through the Start Node" · topics: graphs, breadth-first-search · patterns: shortest-cycle, bfs-branch-labels, undirected-cycle
- all-ferries-run-except-cancelled (S6, L2): "BFS Distances in the Complement of a Directed Graph" · topics: graphs, bfs · patterns: complement-graph, bfs-levels, unvisited-list
- one-way-boat-lines-fewest-boardings (S6, L2): "Fewest Boardings on One-Way Boat Lines" · topics: graphs, bfs · patterns: bfs-shortest-path, implicit-graph, visited-pruning
- cheapest-pass-within-ride-limit (S6, L2): "Smallest Maximum Edge Level Within K Rides" · topics: graphs, bfs, binary-search · patterns: binary-search-on-answer, bfs-shortest-path
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Kuhn (DFS) aur Hopcroft-Karp se maximum matching nikaalna
- König se minimum vertex cover / maximum independent set nikaalna
- Hall's theorem ko proof ke auzaar ki tarah lagana
- DAG ka minimum path cover = n − matching aur Dilworth (antichain) lagana
lesson: about 2,400 words of English and as many of Hinglish; 13 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: jodiyan banana
 2. concept: Kuhn's algorithm
 3. concept: Hopcroft-Karp
 4. concept: König's theorem
 5. concept: Hall's theorem: proof ka auzaar
 6. concept: DAG ka min path cover = n − matching
 7. concept: Dilworth aur antichains
 8. example: Hal kiye udaharan (C++ aur Java)
 9. concept: Dry run: kadam-kadam (visual)
10. note: C++ aur Java: kya alag hai
11. misconception: Galat-fehmi: 'greedy matching kaafi hai'
12. interview: Contest me kaise pehchaanein
13. summary: Saar aur revision card
C++ notes (Hinglish): Kuhn me visited ko timestamp array se reset (memset har baar nahi).
Java notes (Hinglish): Kuhn ka recursive DFS depth ≤ n: bade n par Hopcroft-Karp ya bade stack ka Thread.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S11/bipartite-matching-hall-and-konig/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `min-cost-flow-and-assignment`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S11 · min-cost-flow-and-assignment
stage: S11, CP 3: Expert se Candidate Master (CF 1900-2200)
stage target: CF 1900-2200 (Expert → Candidate Master) · ICPC regional ke hard sawaal
module: s11-graphs-3 (module 4 of 7 in S11); curriculum title: Graphs III
placement.module (English, use exactly): Graphs III
chapter: min-cost-flow-and-assignment (chapter 3 of 6 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Min-cost flow aur assignment: potentials aur Hungarian
position base: 200 (the lesson at position 200; its problems at 201-209, easiest first)
problems: 9 = L3 8 (hard) · L4 1 (hard)
problem positions by level: L3 at 201-208 · L4 at 209
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2100-2400 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): bipartite-matching-hall-and-konig, dijkstra
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- keep-shortest-roads-cheapest-upkeep (S6, L3): "Cheapest Roads That Keep All Shortest Distances" · topics: graphs, shortest-path, greedy · patterns: dijkstra, shortest-path-dag
- smallest-toll-cap-within-deadline (S6, L3): "Smallest Toll Limit That Meets a Deadline" · topics: graphs, shortest-path, binary-search · patterns: binary-search-on-answer, dijkstra
- full-tank-only-truck-fuel (S6, L3): "Cheapest Trip When Pumps Only Fill the Tank Full" · topics: graphs, shortest-path, heap · patterns: dijkstra, state-graph, fuel-state
- close-one-lane-to-end-every-loop (S6, L3): "Remove One Directed Edge to Break All Cycles" · topics: graphs, depth-first-search, topological-sort · patterns: directed-cycle, cycle-extraction, in-degree-peeling
- peon-in-the-room-at-the-exact-minute (S6, L2): "Walk Ending at Node R at Time T" · topics: graphs, breadth-first-search · patterns: bfs-on-states, parity, odd-cycle
- shortest-courier-round-from-the-depot (S6, L2): "Shortest Cycle Through the Start Node" · topics: graphs, breadth-first-search · patterns: shortest-cycle, bfs-branch-labels, undirected-cycle
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Successive shortest path ko Johnson potentials ke saath likhna
- Hungarian algorithm se dense assignment O(n³) me karna
- Min-cost flow me sawaal model karna (kharch, capacity, demand)
lesson: about 2,300 words of English and as many of Hinglish; 10 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: sabse saste jode
 2. concept: SSP with Johnson potentials
 3. concept: Hungarian O(n³)
 4. concept: MCMF modelling
 5. example: Hal kiye udaharan (C++ aur Java)
 6. concept: Dry run: kadam-kadam (visual)
 7. note: C++ aur Java: kya alag hai
 8. misconception: Galat-fehmi: 'negative cost edge par Dijkstra seedha chalega'
 9. interview: Contest me kaise pehchaanein
10. summary: Saar aur revision card
C++ notes (Hinglish): Potentials long long; Hungarian 1-indexed arrays (u, v, p, way).
Java notes (Hinglish): Edges flat int[]/long[] (to, cap, cost, next); Hungarian long[]; TL tight, PriorityQueue<long[]> ki jagah apna heap.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S11/min-cost-flow-and-assignment/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `two-sat`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S11 · two-sat
stage: S11, CP 3: Expert se Candidate Master (CF 1900-2200)
stage target: CF 1900-2200 (Expert → Candidate Master) · ICPC regional ke hard sawaal
module: s11-graphs-3 (module 4 of 7 in S11); curriculum title: Graphs III
placement.module (English, use exactly): Graphs III
chapter: two-sat (chapter 4 of 6 in this module)
chapter title in the curriculum (Hinglish; write your own English title): 2-SAT: shartein ko graph banao
position base: 300 (the lesson at position 300; its problems at 301-308, easiest first)
problems: 8 = L3 8 (hard)
problem positions by level: L3 at 301-308
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2000-2300 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): scc-and-condensation
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- longest-rule-list-that-works (S6, L3): "Longest Prefix of Rules That Has No Cycle" · topics: graphs, topological-sort, binary-search, heap · patterns: binary-search-on-answer, topological-sort, min-heap
- earliest-and-latest-gate-turn (S6, L3): "Earliest and Latest Position in Any Topological Order" · topics: graphs, topological-sort, bitset · patterns: topological-sort, reachability, bitset
- ant-nest-least-late-room (S6, L3): "Smallest Maximum Lateness with Task Dependencies" · topics: graphs, topological-sort, greedy, heap · patterns: reverse-topological-sort, max-heap, exchange-argument
- close-one-lane-to-end-every-loop (S6, L3): "Remove One Directed Edge to Break All Cycles" · topics: graphs, depth-first-search, topological-sort · patterns: directed-cycle, cycle-extraction, in-degree-peeling
- peon-in-the-room-at-the-exact-minute (S6, L2): "Walk Ending at Node R at Time T" · topics: graphs, breadth-first-search · patterns: bfs-on-states, parity, odd-cycle
- shortest-courier-round-from-the-depot (S6, L2): "Shortest Cycle Through the Start Node" · topics: graphs, breadth-first-search · patterns: shortest-cycle, bfs-branch-labels, undirected-cycle
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Boolean shartein (a ∨ b) ko implication graph me badal sakta hai
- SCC se satisfiable check aur assignment nikal sakta hai
- Sawaal ko 2-SAT me model kar sakta hai (xor, 'at most one')
- 2-SAT + binary search ka combination laga sakta hai
lesson: about 2,000 words of English and as many of Hinglish; 11 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: 'har cheez ke do vikalp'
 2. concept: Clauses aur implications
 3. concept: SCC se hal
 4. concept: Assignment nikalna
 5. concept: Modelling ke roop
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Galat-fehmi: '3-SAT bhi aise hi ho jaata hai'
10. interview: Contest me kaise pehchaanein
11. summary: Saar aur revision card
C++ notes (Hinglish): Variable x ke liye nodes 2x aur 2x+1; Tarjan order se assignment.
Java notes (Hinglish): Wahi encoding; iterative Tarjan/Kosaraju (S10 wala).
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S11/two-sat/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `biconnected-components-and-block-cut-tree`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S11 · biconnected-components-and-block-cut-tree
stage: S11, CP 3: Expert se Candidate Master (CF 1900-2200)
stage target: CF 1900-2200 (Expert → Candidate Master) · ICPC regional ke hard sawaal
module: s11-graphs-3 (module 4 of 7 in S11); curriculum title: Graphs III
placement.module (English, use exactly): Graphs III
chapter: biconnected-components-and-block-cut-tree (chapter 5 of 6 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Biconnected components aur block-cut tree
position base: 400 (the lesson at position 400; its problems at 401-408, easiest first)
problems: 8 = L3 8 (hard)
problem positions by level: L3 at 401-408
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2000-2300 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): bridges-and-articulation-points, lca-and-binary-lifting
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- shared-trench-from-any-substation (S6, L3): "Shared Length of Two Tree Paths from One Source" · topics: trees, graphs · patterns: lowest-common-ancestor, binary-lifting, tree-distance
- headworks-site-with-least-relining (S6, L3): "Best Root with the Fewest Edge Metres Reversed" · topics: trees, graphs, dynamic-programming · patterns: rerooting, edge-direction
- longest-test-route-one-old-cable (S6, L2): "Longest Tree Path with at Most One Old Edge" · topics: trees, graphs, dynamic-programming · patterns: tree-dp, tree-diameter
- close-one-lane-to-end-every-loop (S6, L3): "Remove One Directed Edge to Break All Cycles" · topics: graphs, depth-first-search, topological-sort · patterns: directed-cycle, cycle-extraction, in-degree-peeling
- peon-in-the-room-at-the-exact-minute (S6, L2): "Walk Ending at Node R at Time T" · topics: graphs, breadth-first-search · patterns: bfs-on-states, parity, odd-cycle
- shortest-courier-round-from-the-depot (S6, L2): "Shortest Cycle Through the Start Node" · topics: graphs, breadth-first-search · patterns: shortest-cycle, bfs-branch-labels, undirected-cycle
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Edge stack se vertex-biconnected components nikaalna
- Block-cut tree banana
- Block-cut tree par LCA se path ke cut vertices ginna
- Bridge tree par queries karna
lesson: about 2,200 words of English and as many of Hinglish; 11 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: har u-v raaste par kaun se cut vertex
 2. concept: Vertex-biconnected components (edge stack)
 3. concept: Block-cut tree banana
 4. concept: Block-cut tree par LCA se path ke cut vertices
 5. concept: Bridge tree par queries
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Galat-fehmi: 'biconnected = 2-edge-connected'
10. interview: Contest me kaise pehchaanein
11. summary: Saar aur revision card
C++ notes (Hinglish): Edge stack vector<int>; block-cut tree me n + blocks nodes.
Java notes (Hinglish): Iterative low-link explicit edge stack ke saath (int[]); recursion nahi.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S11/biconnected-components-and-block-cut-tree/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `euler-paths`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S11 · euler-paths
stage: S11, CP 3: Expert se Candidate Master (CF 1900-2200)
stage target: CF 1900-2200 (Expert → Candidate Master) · ICPC regional ke hard sawaal
module: s11-graphs-3 (module 4 of 7 in S11); curriculum title: Graphs III
placement.module (English, use exactly): Graphs III
chapter: euler-paths (chapter 6 of 6 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Euler path aur circuit: Hierholzer
position base: 500 (the lesson at position 500; its problems at 501-506, easiest first)
problems: 6 = L3 6 (hard)
problem positions by level: L3 at 501-506
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1900-2300 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): scc-and-condensation, topological-sort
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- longest-rule-list-that-works (S6, L3): "Longest Prefix of Rules That Has No Cycle" · topics: graphs, topological-sort, binary-search, heap · patterns: binary-search-on-answer, topological-sort, min-heap
- earliest-and-latest-gate-turn (S6, L3): "Earliest and Latest Position in Any Topological Order" · topics: graphs, topological-sort, bitset · patterns: topological-sort, reachability, bitset
- ant-nest-least-late-room (S6, L3): "Smallest Maximum Lateness with Task Dependencies" · topics: graphs, topological-sort, greedy, heap · patterns: reverse-topological-sort, max-heap, exchange-argument
- close-one-lane-to-end-every-loop (S6, L3): "Remove One Directed Edge to Break All Cycles" · topics: graphs, depth-first-search, topological-sort · patterns: directed-cycle, cycle-extraction, in-degree-peeling
- peon-in-the-room-at-the-exact-minute (S6, L2): "Walk Ending at Node R at Time T" · topics: graphs, breadth-first-search · patterns: bfs-on-states, parity, odd-cycle
- shortest-courier-round-from-the-depot (S6, L2): "Shortest Cycle Through the Start Node" · topics: graphs, breadth-first-search · patterns: shortest-cycle, bfs-branch-labels, undirected-cycle
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Euler path/circuit ki degree shartein (directed aur undirected) jaanchna
- Hierholzer iterative stack se path nikaalna
- Edges ka kram aur lexicographic chhota path chhapna
- De Bruijn jaisi construction Euler circuit se banana
lesson: about 2,000 words of English and as many of Hinglish; 11 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: har edge ek baar
 2. concept: Euler path/circuit: degree ki shartein
 3. concept: Hierholzer (iterative)
 4. concept: Edges ka kram chhapna
 5. concept: De Bruijn jaisa construction (jhalak)
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Galat-fehmi: 'har connected graph me Euler path hota hai'
10. interview: Contest me kaise pehchaanein
11. summary: Saar aur revision card
C++ notes (Hinglish): Hierholzer iterative stack se; used[edge] array; adjacency pointer (har node ka agla edge index).
Java notes (Hinglish): Hierholzer iterative; edges flat int[]; har node ka pointer int[].
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S11/euler-paths/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

### S11 module 5: Strings III (`s11-strings-3`)

#### `suffix-array-and-lcp`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S11 · suffix-array-and-lcp
stage: S11, CP 3: Expert se Candidate Master (CF 1900-2200)
stage target: CF 1900-2200 (Expert → Candidate Master) · ICPC regional ke hard sawaal
module: s11-strings-3 (module 5 of 7 in S11); curriculum title: Strings III
placement.module (English, use exactly): Strings III
chapter: suffix-array-and-lcp (chapter 1 of 3 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Suffix array aur LCP (Kasai)
position base: 0 (the lesson at position 0; its problems at 1-11, easiest first)
problems: 11 = L3 10 (hard) · L4 1 (hard)
problem positions by level: L3 at 1-10 · L4 at 11
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2000-2400 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): string-hashing, counting-sort-and-sort-thinking, sparse-table-and-rmq
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- laddoo-for-children (S4, L2): "Most Children Who Can Get a Big Enough Laddoo" · topics: sorting, greedy, two-pointers · patterns: sort-first, greedy-matching, smallest-that-fits
- unique-jersey-increments (S4, L2): "Fewest Moves to Give Everyone a Different Room" · topics: sorting, greedy · patterns: sort-first, running-next-allowed
- strongest-triangle-frame (S4, L2): "Largest Triangle Perimeter Under a Length Limit" · topics: sorting, greedy · patterns: sort-first, neighbours-after-sorting, offline-queries
- duplicate-segments-count (S4, L2): "Count Pairs of Identical Line Segments" · topics: hashing, hash-maps · patterns: composite-key, normalised-form, count-pairs
- window-distinct-anti-hash (S4, L2): "Count Distinct Numbers in Every Window" · topics: hashing, hash-maps, sliding-window · patterns: window-count-map, anti-hash
- pair-sum-count-anti-hash (S4, L2): "Count Pairs with Sum K, Safe from Hash Attacks" · topics: hashing, hash-maps · patterns: pair-counting, complement-lookup, anti-hash
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Suffix array O(n log n) (doubling) me bana sakta hai
- Kasai se LCP array nikal sakta hai
- Distinct substrings, do strings ka LCS, k-th substring nikal sakta hai
- SA + sparse table se kisi bhi do suffix ka LCP de sakta hai
lesson: about 2,500 words of English and as many of Hinglish; 13 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: substrings ke bade sawaal
 2. concept: Suffixes sort karna
 3. concept: Doubling + counting sort
 4. concept: LCP (Kasai)
 5. concept: Applications
 6. concept: SA + RMQ
 7. concept: Sabse chhota cyclic shift aur Lyndon (Duval)
 8. example: Hal kiye udaharan (C++ aur Java)
 9. concept: Dry run: kadam-kadam (visual)
10. note: C++ aur Java: kya alag hai
11. misconception: Galat-fehmi: 'suffix array suffix tree jitna bhaari hai'
12. interview: Contest me kaise pehchaanein
13. summary: Saar aur revision card
C++ notes (Hinglish): Counting sort wala doubling; vector<int> sa, rank, tmp.
Java notes (Hinglish): int[] arrays; comparator sort (O(n log² n)) Java me dheema, counting sort wala roop.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S11/suffix-array-and-lcp/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `aho-corasick`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S11 · aho-corasick
stage: S11, CP 3: Expert se Candidate Master (CF 1900-2200)
stage target: CF 1900-2200 (Expert → Candidate Master) · ICPC regional ke hard sawaal
module: s11-strings-3 (module 5 of 7 in S11); curriculum title: Strings III
placement.module (English, use exactly): Strings III
chapter: aho-corasick (chapter 2 of 3 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Aho-Corasick: kai patterns ek saath
position base: 100 (the lesson at position 100; its problems at 101-108, easiest first)
problems: 8 = L3 7 (hard) · L4 1 (hard)
problem positions by level: L3 at 101-107 · L4 at 108
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2000-2400 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): kmp-and-z-function, trie-basics
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- bus-crews-driver-two-conductors (S6, L3): "Maximum Shared-Prefix Score of One-and-Two Teams" · topics: trie, strings, greedy · patterns: trie, subtree-count, greedy-by-depth
- village-name-one-smudged-letter (S6, L2): "Count Names Matching a Prefix with One Wrong Letter" · topics: trie, strings · patterns: trie, branch-with-one-mismatch
- office-title-longest-rank-ladder (S6, L2): "Longest Chain of Words Where Each Is a Prefix" · topics: trie, strings · patterns: trie, marks-on-path
- family-branches-own-coins-cover-gap (S6, L2): "Nodes Whose Value Covers the Subtree Sum Gap" · topics: trees, recursion · patterns: postorder, subtree-sum
- next-dead-end-village-on-the-round (S6, L2): "Next Leaf After a Node in Inorder" · topics: trees, arrays · patterns: inorder, precomputation
- salary-not-below-boss-average (S6, L2): "Nodes Not Below Their Ancestors' Average" · topics: trees, recursion · patterns: preorder, path-state
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Trie par failure links BFS se banana
- Goto function (automaton) aur output links se saare matches ginna
- Automaton par DP (patterns se bach kar strings ginna) karna
lesson: about 2,300 words of English and as many of Hinglish; 11 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: bahut saare patterns
 2. concept: Trie + failure links
 3. concept: Goto function (automaton)
 4. concept: Matches ginna (output links)
 5. concept: Automaton par DP
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Galat-fehmi: 'har pattern ke liye alag KMP kaafi'
10. interview: Contest me kaise pehchaanein
11. summary: Saar aur revision card
C++ notes (Hinglish): int go[N][26], link[N]; BFS queue array se.
Java notes (Hinglish): Flat int[] go (node * 26 + c); objects nahi.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S11/aho-corasick/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `suffix-automaton`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S11 · suffix-automaton
stage: S11, CP 3: Expert se Candidate Master (CF 1900-2200)
stage target: CF 1900-2200 (Expert → Candidate Master) · ICPC regional ke hard sawaal
module: s11-strings-3 (module 5 of 7 in S11); curriculum title: Strings III
placement.module (English, use exactly): Strings III
chapter: suffix-automaton (chapter 3 of 3 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Suffix automaton: clones, distinct substrings aur LCS
position base: 200 (the lesson at position 200; its problems at 201-208, easiest first)
problems: 8 = L3 7 (hard) · L4 1 (hard)
problem positions by level: L3 at 201-207 · L4 at 208
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2100-2400 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): aho-corasick, suffix-array-and-lcp
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- bus-crews-driver-two-conductors (S6, L3): "Maximum Shared-Prefix Score of One-and-Two Teams" · topics: trie, strings, greedy · patterns: trie, subtree-count, greedy-by-depth
- village-name-one-smudged-letter (S6, L2): "Count Names Matching a Prefix with One Wrong Letter" · topics: trie, strings · patterns: trie, branch-with-one-mismatch
- office-title-longest-rank-ladder (S6, L2): "Longest Chain of Words Where Each Is a Prefix" · topics: trie, strings · patterns: trie, marks-on-path
- laddoo-for-children (S4, L2): "Most Children Who Can Get a Big Enough Laddoo" · topics: sorting, greedy, two-pointers · patterns: sort-first, greedy-matching, smallest-that-fits
- unique-jersey-increments (S4, L2): "Fewest Moves to Give Everyone a Different Room" · topics: sorting, greedy · patterns: sort-first, running-next-allowed
- strongest-triangle-frame (S4, L2): "Largest Triangle Perimeter Under a Length Limit" · topics: sorting, greedy · patterns: sort-first, neighbours-after-sorting, offline-queries
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Clones ke saath suffix automaton banana
- Distinct substrings ginna
- Har substring ki occurrence count nikaalna
- Do strings ka LCS automaton se nikaalna
lesson: about 2,300 words of English and as many of Hinglish; 11 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: ek string ke saare substrings ek chhote automaton me
 2. concept: Build: link, len aur clones
 3. concept: Distinct substrings
 4. concept: Occurrence count
 5. concept: Do strings ka LCS
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Galat-fehmi: 'suffix automaton ke states n² ho sakte hain'
10. interview: Contest me kaise pehchaanein
11. summary: Saar aur revision card
C++ notes (Hinglish): next[2n][26] int, link, len arrays; clone me next copy.
Java notes (Hinglish): Flat int[] next (state * 26 + c), link aur len int[]; objects nahi.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S11/suffix-automaton/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

### S11 module 6: Maths IV and geometry II (`s11-math-4`)

#### `mobius-and-multiplicative-functions`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S11 · mobius-and-multiplicative-functions
stage: S11, CP 3: Expert se Candidate Master (CF 1900-2200)
stage target: CF 1900-2200 (Expert → Candidate Master) · ICPC regional ke hard sawaal
module: s11-math-4 (module 6 of 7 in S11); curriculum title: Maths IV aur geometry II
placement.module (English, use exactly): Maths IV and geometry II
chapter: mobius-and-multiplicative-functions (chapter 1 of 8 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Möbius aur multiplicative functions
position base: 0 (the lesson at position 0; its problems at 1-9, easiest first)
problems: 9 = L3 8 (hard) · L4 1 (hard)
problem positions by level: L3 at 1-8 · L4 at 9
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2000-2400 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): euler-phi-and-exponent-towers, inclusion-exclusion-and-counting-2
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- shortest-stretch-or-at-least-k (S4, L3): "Shortest Subarray With OR at Least K" · topics: bit-manipulation, two-pointers, sliding-window · patterns: per-bit-counts, shrinkable-window, monotone-or
- distinct-or-of-stretches (S4, L3): "Count Distinct OR Values of All Subarrays" · topics: bit-manipulation, arrays · patterns: ors-ending-here, monotone-bitwise-chain, dedupe-adjacent
- closest-xor-pair (S4, L2): "Smallest XOR of Any Pair" · topics: bit-manipulation, sorting · patterns: highest-differing-bit, sort-then-adjacent
- best-and-pair (S4, L2): "Largest Bitwise AND of Any Pair" · topics: bit-manipulation, greedy · patterns: greedy-from-top-bit, candidate-filtering
- set-bits-up-to-n (S4, L2): "Count All One Bits From 1 to N" · topics: bit-manipulation, math · patterns: count-per-bit, cycle-counting
- range-and-of-days (S4, L2): "Bitwise AND of All Numbers From L to R" · topics: bit-manipulation · patterns: common-binary-prefix, range-and
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Multiplicative functions (phi, mu, d, sigma) linear sieve se nikal sakta hai
- Möbius inversion se gcd = 1 / gcd = g wale pairs gin sakta hai
- Divisor-sum transforms (har d ke multiples) laga sakta hai
- Floor division ke blocks (n/i ki values) ka trick jaanta hai
lesson: about 2,500 words of English and as many of Hinglish; 12 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: gcd-counting ka shortcut
 2. concept: Multiplicative functions
 3. concept: Linear sieve se mu aur phi
 4. concept: Möbius inversion
 5. concept: gcd pairs ki ginti
 6. concept: n/i blocks
 7. example: Hal kiye udaharan (C++ aur Java)
 8. concept: Dry run: kadam-kadam (visual)
 9. note: C++ aur Java: kya alag hai
10. misconception: Galat-fehmi: 'mu sirf -1 aur 1 hota hai'
11. interview: Contest me kaise pehchaanein
12. summary: Saar aur revision card
C++ notes (Hinglish): int mu[N], phi[N] global; jod long long me.
Java notes (Hinglish): int[] mu, phi static; jod long me.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S11/mobius-and-multiplicative-functions/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `number-theory-advanced`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S11 · number-theory-advanced
stage: S11, CP 3: Expert se Candidate Master (CF 1900-2200)
stage target: CF 1900-2200 (Expert → Candidate Master) · ICPC regional ke hard sawaal
module: s11-math-4 (module 6 of 7 in S11); curriculum title: Maths IV aur geometry II
placement.module (English, use exactly): Maths IV and geometry II
chapter: number-theory-advanced (chapter 2 of 8 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Number theory IV: baby-step giant-step, primitive root, Lagrange interpolation
position base: 100 (the lesson at position 100; its problems at 101-108, easiest first)
problems: 8 = L3 7 (hard) · L4 1 (hard)
problem positions by level: L3 at 101-107 · L4 at 108
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2000-2400 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): euler-phi-and-exponent-towers, modular-inverse-and-ncr
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- stretch-product-queries-mod (S4, L2): "Range Product Queries Modulo a Prime" · topics: modular-arithmetic, prefix-sums, math · patterns: prefix-products, modular-inverse, range-queries
- divisor-sum-from-factorization (S4, L2): "Count and Sum of Divisors from Prime Factors" · topics: modular-arithmetic, number-theory, math · patterns: modular-inverse, geometric-series-mod, fast-power
- repeated-squaring-steps (S4, L2): "Value After K Rounds of Squaring Modulo a Prime" · topics: modular-arithmetic, math · patterns: fast-power, fermat-exponent-reduction
- exactly-k-prime-factors (S4, L2): "Count Numbers with K Distinct Prime Factors" · topics: number-theory, prefix-sums · patterns: sieve-of-eratosthenes, count-over-multiples, prefix-count-queries
- square-product-pairs (S4, L2): "Count Pairs Whose Product is a Perfect Square" · topics: number-theory, hashing · patterns: smallest-prime-factor-sieve, square-free-part, count-equal-pairs
- factorial-divisible-power (S4, L2): "Largest Power of M Dividing N Factorial" · topics: number-theory, math · patterns: legendre-formula, prime-factorization, sieve-of-eratosthenes
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Baby-step giant-step se a^x ≡ b (mod m) hal karna
- Primitive root dhoondhna aur discrete root ki jhalak
- Lagrange interpolation se 1^k + … + n^k O(k) me nikaalna (n 10^9 tak)
- Floor-sum ki jhalak paana
lesson: about 2,200 words of English and as many of Hinglish; 11 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: ICPC notebook ke staples
 2. concept: Baby-step giant-step: a^x = b mod m
 3. concept: Primitive root aur discrete root (jhalak)
 4. concept: Lagrange interpolation: 1^k + ... + n^k O(k) me
 5. concept: Floor-sum ki jhalak
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Galat-fehmi: 'har modulus ka primitive root hota hai'
10. interview: Contest me kaise pehchaanein
11. summary: Saar aur revision card
C++ notes (Hinglish): BSGS me unordered_map + reserve (ya sort + binary search); interpolation me prefix/suffix products.
Java notes (Hinglish): BSGS me HashMap<Long,Integer> dheema: sort + binary search long[] par; interpolation long[].
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S11/number-theory-advanced/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `advanced-counting`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S11 · advanced-counting
stage: S11, CP 3: Expert se Candidate Master (CF 1900-2200)
stage target: CF 1900-2200 (Expert → Candidate Master) · ICPC regional ke hard sawaal
module: s11-math-4 (module 6 of 7 in S11); curriculum title: Maths IV aur geometry II
placement.module (English, use exactly): Maths IV and geometry II
chapter: advanced-counting (chapter 3 of 8 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Counting III: Stirling, Bell, Burnside, ballot, Prüfer aur generating functions
position base: 200 (the lesson at position 200; its problems at 201-212, easiest first)
problems: 12 = L3 11 (hard) · L4 1 (hard)
problem positions by level: L3 at 201-211 · L4 at 212
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1900-2400 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): inclusion-exclusion-and-counting-2, permutations-and-cycles, modular-inverse-and-ncr, dp-counting-and-dags
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- theatre-show-jobs-no-chain-skips (S7, L3): "Jobs That Lie on Every Longest Chain" · topics: dynamic-programming, graphs, topological-sort · patterns: dag-longest-path, critical-path, sweep
- binding-volumes-never-thinner (S7, L3): "Count Splits into Blocks with Non-Decreasing Sums" · topics: dynamic-programming, prefix-sums, two-pointers · patterns: partition-dp, prefix-sum-dp, two-pointers, counting-dp
- bridge-walk-no-two-steep-legs (S7, L3): "Shortest Routes Without Two Steep Legs Together" · topics: dynamic-programming, graphs, shortest-paths · patterns: dag-dp, state-expansion, counting-paths, topological-order
- shortest-stretch-or-at-least-k (S4, L3): "Shortest Subarray With OR at Least K" · topics: bit-manipulation, two-pointers, sliding-window · patterns: per-bit-counts, shrinkable-window, monotone-or
- distinct-or-of-stretches (S4, L3): "Count Distinct OR Values of All Subarrays" · topics: bit-manipulation, arrays · patterns: ors-ending-here, monotone-bitwise-chain, dedupe-adjacent
- closest-xor-pair (S4, L2): "Smallest XOR of Any Pair" · topics: bit-manipulation, sorting · patterns: highest-differing-bit, sort-then-adjacent
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Stirling (dono prakaar), Bell aur partitions ginna
- Burnside lemma se ghumaav ke baad alag rang-bharaai ginna
- Reflection principle aur ballot se generalized Catalan nikaalna
- Prüfer sequence se labelled trees ginna
- Contribution counting aur generating functions (OGF/EGF) ki jhalak, FFT se jod
lesson: about 2,500 words of English and as many of Hinglish; 13 sections; 4 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: CF D/E ki ginti
 2. concept: Stirling (dono prakaar), Bell, partitions
 3. concept: Burnside lemma: ghumaav ke baad alag rang-bharaai
 4. concept: Reflection principle aur ballot
 5. concept: Prüfer sequence aur labelled trees ki ginti
 6. concept: Contribution counting: har tukda kitni baar
 7. concept: Generating functions ki jhalak (OGF/EGF, FFT se jodo)
 8. example: Hal kiye udaharan (C++ aur Java)
 9. concept: Dry run: kadam-kadam (visual)
10. note: C++ aur Java: kya alag hai
11. misconception: Galat-fehmi: 'symmetry wali ginti me seedha n se bhaag do'
12. interview: Contest me kaise pehchaanein
13. summary: Saar aur revision card
C++ notes (Hinglish): Stirling table O(n²) mod p; Burnside me gcd se cycles; factorial aur inverse factorial pehle se.
Java notes (Hinglish): Stirling/Bell tables `long[][]` me, har jod/guna ke baad `% MOD`; factorial + inverse factorial ek baar `long[]` me; Burnside me `gcd` ke liye apna static method.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S11/advanced-counting/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `fft-and-ntt`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S11 · fft-and-ntt
stage: S11, CP 3: Expert se Candidate Master (CF 1900-2200)
stage target: CF 1900-2200 (Expert → Candidate Master) · ICPC regional ke hard sawaal
module: s11-math-4 (module 6 of 7 in S11); curriculum title: Maths IV aur geometry II
placement.module (English, use exactly): Maths IV and geometry II
chapter: fft-and-ntt (chapter 4 of 8 in this module)
chapter title in the curriculum (Hinglish; write your own English title): FFT aur NTT: polynomial multiplication
position base: 300 (the lesson at position 300; its problems at 301-309, easiest first)
problems: 9 = L3 8 (hard) · L4 1 (hard)
problem positions by level: L3 at 301-308 · L4 at 309
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2100-2400 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): modular-inverse-and-ncr, recursion-tree-and-leap-of-faith, euler-phi-and-exponent-towers, number-theory-advanced, constant-factor-and-java-performance
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- kth-call-in-tree (S5, L2): "Argument of the K-th Call in a Recursion" · topics: recursion · patterns: recursion-tree, leap-of-faith, call-count
- boss-chain-depths (S5, L2): "Depth of Every Employee Below Top Bosses" · topics: recursion, arrays · patterns: leap-of-faith, deep-recursion, memoization
- bead-necklace-count (S5, L2): "Count Red Beads in a Recursive String" · topics: recursion, divide-and-conquer · patterns: leap-of-faith, recursion-tree, halving, call-count
- stretch-product-queries-mod (S4, L2): "Range Product Queries Modulo a Prime" · topics: modular-arithmetic, prefix-sums, math · patterns: prefix-products, modular-inverse, range-queries
- divisor-sum-from-factorization (S4, L2): "Count and Sum of Divisors from Prime Factors" · topics: modular-arithmetic, number-theory, math · patterns: modular-inverse, geometric-series-mod, fast-power
- repeated-squaring-steps (S4, L2): "Value After K Rounds of Squaring Modulo a Prime" · topics: modular-arithmetic, math · patterns: fast-power, fermat-exponent-reduction
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Polynomial multiplication ko convolution ki tarah pehchaan sakta hai
- Iterative FFT aur NTT (998244353) likh sakta hai
- Double FFT ki precision seema samajh kar NTT chun sakta hai
- Sums ki ginti, wildcard matching jaise sawaal convolution se kar sakta hai
lesson: about 2,500 words of English and as many of Hinglish; 13 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: O(n²) se O(n log n) convolution
 2. concept: Complex numbers aur roots of unity
 3. concept: Polynomials aur convolution
 4. concept: FFT ka idea: roots of unity
 5. concept: Iterative FFT
 6. concept: NTT
 7. concept: Applications
 8. example: Hal kiye udaharan (C++ aur Java)
 9. concept: Dry run: kadam-kadam (visual)
10. note: C++ aur Java: kya alag hai
11. misconception: Galat-fehmi: 'double FFT se mod 10^9+7 ka jawab safe hai'
12. interview: Contest me kaise pehchaanein
13. summary: Saar aur revision card
C++ notes (Hinglish): complex<double> ya apna struct; NTT long long me.
Java notes (Hinglish): Complex objects bahut dheeme: re[] aur im[] double arrays; NTT long[] me.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S11/fft-and-ntt/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `linear-algebra-for-cp`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S11 · linear-algebra-for-cp
stage: S11, CP 3: Expert se Candidate Master (CF 1900-2200)
stage target: CF 1900-2200 (Expert → Candidate Master) · ICPC regional ke hard sawaal
module: s11-math-4 (module 6 of 7 in S11); curriculum title: Maths IV aur geometry II
placement.module (English, use exactly): Maths IV and geometry II
chapter: linear-algebra-for-cp (chapter 5 of 8 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Linear algebra: Gaussian elimination aur XOR basis
position base: 400 (the lesson at position 400; its problems at 401-411, easiest first)
problems: 11 = L3 11 (hard)
problem positions by level: L3 at 401-411
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2000-2300 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): matrix-exponentiation, bitwise-problem-patterns, probability-and-expected-value
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- stretch-product-queries-mod (S4, L2): "Range Product Queries Modulo a Prime" · topics: modular-arithmetic, prefix-sums, math · patterns: prefix-products, modular-inverse, range-queries
- divisor-sum-from-factorization (S4, L2): "Count and Sum of Divisors from Prime Factors" · topics: modular-arithmetic, number-theory, math · patterns: modular-inverse, geometric-series-mod, fast-power
- repeated-squaring-steps (S4, L2): "Value After K Rounds of Squaring Modulo a Prime" · topics: modular-arithmetic, math · patterns: fast-power, fermat-exponent-reduction
- vegetable-truck-one-long-drive (S7, L3): "Cheapest Route with One Extra Long Jump Allowed" · topics: dynamic-programming, arrays · patterns: linear-dp, sliding-window-minimum, monotonic-queue, two-states
- harvester-rentals-with-idle-days (S7, L2): "Most Profit from Fixed Length Jobs with Gaps" · topics: dynamic-programming, arrays · patterns: linear-dp, take-or-skip, prefix-sums
- flooded-field-stone-hops (S7, L2): "Count Ways to Cross with Bounded Jumps" · topics: dynamic-programming, strings · patterns: linear-dp, count-ways, sliding-window-sum
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Gaussian elimination mod p se equations hal kar sakta hai
- XOR basis (GF(2) par linear basis) bana kar max XOR subset nikal sakta hai
- Rank aur solutions ki ginti nikal sakta hai
- Determinant mod p ki jhalak jaanta hai
lesson: about 2,400 words of English and as many of Hinglish; 13 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: XOR aur equations ke sawaal
 2. concept: Gaussian elimination
 3. concept: Mod p par
 4. concept: XOR basis
 5. concept: Max XOR, XOR values ki ginti
 6. concept: Cycle wale EV: equations ka system (Gaussian mod p)
 7. concept: Determinant mod p aur matrix-tree theorem (spanning trees ginna)
 8. example: Hal kiye udaharan (C++ aur Java)
 9. concept: Dry run: kadam-kadam (visual)
10. note: C++ aur Java: kya alag hai
11. misconception: Galat-fehmi: 'XOR basis = sorted array'
12. interview: Contest me kaise pehchaanein
13. summary: Saar aur revision card
C++ notes (Hinglish): bitset<N> rows se GF(2) elimination tez.
Java notes (Hinglish): long[] rows (64 bits ek long) se GF(2) elimination.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S11/linear-algebra-for-cp/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `primality-and-randomized-algorithms`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S11 · primality-and-randomized-algorithms
stage: S11, CP 3: Expert se Candidate Master (CF 1900-2200)
stage target: CF 1900-2200 (Expert → Candidate Master) · ICPC regional ke hard sawaal
module: s11-math-4 (module 6 of 7 in S11); curriculum title: Maths IV aur geometry II
placement.module (English, use exactly): Maths IV and geometry II
chapter: primality-and-randomized-algorithms (chapter 6 of 8 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Randomized algorithms, Miller-Rabin aur hashing tricks
position base: 500 (the lesson at position 500; its problems at 501-510, easiest first)
problems: 10 = L3 10 (hard)
problem positions by level: L3 at 501-510
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1900-2300 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): extended-euclid-and-crt, euler-phi-and-exponent-towers, string-hashing
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- duplicate-segments-count (S4, L2): "Count Pairs of Identical Line Segments" · topics: hashing, hash-maps · patterns: composite-key, normalised-form, count-pairs
- window-distinct-anti-hash (S4, L2): "Count Distinct Numbers in Every Window" · topics: hashing, hash-maps, sliding-window · patterns: window-count-map, anti-hash
- pair-sum-count-anti-hash (S4, L2): "Count Pairs with Sum K, Safe from Hash Attacks" · topics: hashing, hash-maps · patterns: pair-counting, complement-lookup, anti-hash
- stretch-product-queries-mod (S4, L2): "Range Product Queries Modulo a Prime" · topics: modular-arithmetic, prefix-sums, math · patterns: prefix-products, modular-inverse, range-queries
- divisor-sum-from-factorization (S4, L2): "Count and Sum of Divisors from Prime Factors" · topics: modular-arithmetic, number-theory, math · patterns: modular-inverse, geometric-series-mod, fast-power
- repeated-squaring-steps (S4, L2): "Value After K Rounds of Squaring Modulo a Prime" · topics: modular-arithmetic, math · patterns: fast-power, fermat-exponent-reduction
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Miller-Rabin se 64-bit numbers ka prime test kar sakta hai
- Pollard rho ka idea aur kab chahiye bata sakta hai
- Random XOR/sum hashing se sets/multisets compare kar sakta hai
- Random shuffle aur random pivot se adversarial tests bekaar kar sakta hai
lesson: about 2,500 words of English and as many of Hinglish; 12 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: jab deterministic raasta mushkil ho
 2. concept: Achha random: mt19937 / SplittableRandom aur seeds
 3. concept: Miller-Rabin (64-bit ke liye tay bases)
 4. concept: Pollard rho ki jhalak
 5. concept: Set hashing: random values ka XOR/sum
 6. concept: Random shuffle aur expected complexity
 7. example: Hal kiye udaharan (C++ aur Java)
 8. concept: Dry run: kadam-kadam (visual)
 9. note: C++ aur Java: kya alag hai
10. misconception: Galat-fehmi: 'rand() kaafi achha hai'
11. interview: Contest me kaise pehchaanein
12. summary: Saar aur revision card
C++ notes (Hinglish): mt19937_64 rng(chrono::steady_clock::now().time_since_epoch().count()); rand() Windows par sirf 32767 tak.
Java notes (Hinglish): SplittableRandom / ThreadLocalRandom; Miller-Rabin ke mulmod ke liye Math.multiplyHigh; BigInteger.isProbablePrime sirf jaanch ke liye.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S11/primality-and-randomized-algorithms/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `convex-hull-and-sweep-line`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S11 · convex-hull-and-sweep-line
stage: S11, CP 3: Expert se Candidate Master (CF 1900-2200)
stage target: CF 1900-2200 (Expert → Candidate Master) · ICPC regional ke hard sawaal
module: s11-math-4 (module 6 of 7 in S11); curriculum title: Maths IV aur geometry II
placement.module (English, use exactly): Maths IV and geometry II
chapter: convex-hull-and-sweep-line (chapter 7 of 8 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Geometry II: convex hull, point in polygon aur sweep line
position base: 600 (the lesson at position 600; its problems at 601-610, easiest first)
problems: 10 = L3 10 (hard)
problem positions by level: L3 at 601-610
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1900-2300 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): geometry-basics, sweep-line-and-coordinate-compression
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- handshakes-big (S1, L1): "Count Handshakes Among a Huge Group" · topics: integer-overflow, math, arithmetic · patterns: closed-form-formula, multiply-before-divide, choose-type-by-range
- chessboard-squares-big (S1, L1): "Count All Squares on an N by N Board" · topics: integer-overflow, math, arithmetic · patterns: closed-form-formula, multiply-before-divide, choose-type-by-range
- product-mod-billion (S1, L0): "Remainder of a Large Product" · topics: integer-overflow, modulo, arithmetic · patterns: choose-type-by-range, mod-of-product
- exact-ratio-standings (S3, L2): "Rank Clubs by Exact Win Ratio" · topics: sorting, math · patterns: custom-comparator, cross-multiplication, multi-key-sort
- weighted-job-order (S3, L2): "Order Jobs to Minimise the Total Weighted Penalty" · topics: sorting, greedy, math · patterns: exchange-argument, custom-comparator, cross-multiplication
- word-frequency-rank (S3, L1): "Rank Words by How Often They Appear" · topics: sorting, strings, counting · patterns: sort-then-count-runs, custom-comparator
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Monotone chain se convex hull bana sakta hai (collinear points ke saath bhi)
- Rotating calipers se diameter/width nikal sakta hai
- Point in polygon (convex aur general) check kar sakta hai
- Sweep line se closest pair ya segment events hal kar sakta hai
lesson: about 2,500 words of English and as many of Hinglish; 12 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: ICPC geometry ka core
 2. concept: Convex hull: monotone chain
 3. concept: Collinear aur duplicate points
 4. concept: Rotating calipers
 5. concept: Point in polygon
 6. concept: Sweep line: closest pair
 7. example: Hal kiye udaharan (C++ aur Java)
 8. concept: Dry run: kadam-kadam (visual)
 9. note: C++ aur Java: kya alag hai
10. misconception: Galat-fehmi: 'hull ke liye angle se sort hamesha safe'
11. interview: Contest me kaise pehchaanein
12. summary: Saar aur revision card
C++ notes (Hinglish): Integer cross product long long me; long double sirf distances ke liye.
Java notes (Hinglish): long cross product; points ko index sort (long key) se, Point objects ka sort dheema.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S11/convex-hull-and-sweep-line/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `geometry-circles-and-half-planes`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S11 · geometry-circles-and-half-planes
stage: S11, CP 3: Expert se Candidate Master (CF 1900-2200)
stage target: CF 1900-2200 (Expert → Candidate Master) · ICPC regional ke hard sawaal
module: s11-math-4 (module 6 of 7 in S11); curriculum title: Maths IV aur geometry II
placement.module (English, use exactly): Maths IV and geometry II
chapter: geometry-circles-and-half-planes (chapter 8 of 8 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Geometry III: lines, circles, half-planes aur minimum enclosing circle
position base: 700 (the lesson at position 700; its problems at 701-712, easiest first)
problems: 12 = L3 11 (hard) · L4 1 (hard)
problem positions by level: L3 at 701-711 · L4 at 712
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2000-2400 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): convex-hull-and-sweep-line, binary-search-on-reals-and-ternary
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- p-pairs-closest-heights (S4, L3): "Form P Pairs to Minimise the Largest Difference" · topics: binary-search, sorting, greedy · patterns: binary-search-on-answer, minimise-the-maximum, feasibility-check, greedy-check, exchange-argument
- torches-for-night-patrol (S4, L3): "Longest Time K Torches Can Run on Swappable Batteries" · topics: binary-search, sorting, prefix-sums, greedy · patterns: binary-search-on-answer, maximise-the-answer, feasibility-check, capped-sum-check, exchange-or-wrap-around-proof
- letters-erased-still-hidden (S4, L3): "Last Deletion After Which a Subsequence Survives" · topics: binary-search, strings, two-pointers · patterns: binary-search-on-answer, last-true, subsequence-check, time-stamps
- handshakes-big (S1, L1): "Count Handshakes Among a Huge Group" · topics: integer-overflow, math, arithmetic · patterns: closed-form-formula, multiply-before-divide, choose-type-by-range
- chessboard-squares-big (S1, L1): "Count All Squares on an N by N Board" · topics: integer-overflow, math, arithmetic · patterns: closed-form-formula, multiply-before-divide, choose-type-by-range
- product-mod-billion (S1, L0): "Remainder of a Large Product" · topics: integer-overflow, modulo, arithmetic · patterns: choose-type-by-range, mod-of-product
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Line ka parametric roop aur line-line intersection nikaalna
- Point se line/segment ki doori nikaalna
- Line-circle, circle-circle intersection aur tangents nikaalna
- Half-plane intersection (angle sort + deque) karna
- Minimum enclosing circle (random shuffle, expected O(n)) aur polygon ko line se kaatna
lesson: about 2,500 words of English and as many of Hinglish; 14 sections; 3 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: ICPC ke lagbhag har set me geometry
 2. concept: Line ka parametric roop aur line-line intersection
 3. concept: Point se line/segment ki doori
 4. concept: Circle: line-circle, circle-circle intersection, tangents
 5. concept: Half-plane intersection (angle sort + deque)
 6. concept: Minimum enclosing circle (random shuffle, expected O(n))
 7. concept: Polygon ko line se kaatna
 8. concept: Simpson integration ki jhalak
 9. example: Hal kiye udaharan (C++ aur Java)
10. concept: Dry run: kadam-kadam (visual)
11. note: C++ aur Java: kya alag hai
12. misconception: Galat-fehmi: 'double me == se point barabar jaancho'
13. interview: Contest me kaise pehchaanein
14. summary: Saar aur revision card
C++ notes (Hinglish): long double aur eps; `atan2l` se angle sort me precision ka jaal (half + cross behtar); exact predicates integer me.
Java notes (Hinglish): long double nahi: predicates integer (long) me exact rakho, doori/intersection double me eps 1e-9 aur Math.hypot.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S11/geometry-circles-and-half-planes/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

### S11 module 7: Problem solving at 2000 (`s11-problem-solving-2000`)

#### `constructive-and-adhoc-hard`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S11 · constructive-and-adhoc-hard
stage: S11, CP 3: Expert se Candidate Master (CF 1900-2200)
stage target: CF 1900-2200 (Expert → Candidate Master) · ICPC regional ke hard sawaal
module: s11-problem-solving-2000 (module 7 of 7 in S11); curriculum title: 2000 par problem solving
placement.module (English, use exactly): Problem solving at 2000
chapter: constructive-and-adhoc-hard (chapter 1 of 5 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Hard constructive aur ad-hoc
position base: 0 (the lesson at position 0; its problems at 1-24, easiest first)
problems: 24 = L3 24 (hard)
problem positions by level: L3 at 1-24
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1900-2300 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): constructive-algorithms-2, ladder-1700-1900, constructive-and-math-adhoc-1800
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- diverse-gcd-grid (S4, L2): "Grid Whose Row and Column GCDs Are All Different" · topics: constructive, gcd, number-theory, multiple-test-cases · patterns: lower-bound-then-match, direct-construction, print-any
- odd-sum-blocks-split (S4, L2): "Split Into Exactly K Blocks With Odd Sums" · topics: constructive, parity, multiple-test-cases · patterns: parity-invariant, direct-construction, print-any
- k-distinct-gaps-order (S4, L2): "Permutation With Exactly K Different Gaps" · topics: constructive, permutations, multiple-test-cases · patterns: zig-zag, direct-construction, print-any
- exactly-k-prime-factors (S4, L2): "Count Numbers with K Distinct Prime Factors" · topics: number-theory, prefix-sums · patterns: sieve-of-eratosthenes, count-over-multiples, prefix-count-queries
- square-product-pairs (S4, L2): "Count Pairs Whose Product is a Perfect Square" · topics: number-theory, hashing · patterns: smallest-prime-factor-sieve, square-free-part, count-equal-pairs
- factorial-divisible-power (S4, L2): "Largest Power of M Dividing N Factorial" · topics: number-theory, math · patterns: legendre-formula, prime-factorization, sieve-of-eratosthenes
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Extremal principle (sabse bada/chhota element) se shuru kar sakta hai
- Problem ko graph/tree me model karke dekh sakta hai
- Observations ki chain likh kar proof bana sakta hai
- Chhote n ke brute se conjecture aur phir proof kar sakta hai
lesson: about 2,400 words of English and as many of Hinglish; 12 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: Div 2 D/E ka dil
 2. concept: Extremal principle
 3. concept: Modelling: graph banao
 4. concept: Observation chain
 5. concept: Brute → conjecture → proof
 6. concept: Ulta aur incremental soch
 7. example: Hal kiye udaharan (C++ aur Java)
 8. concept: Dry run: kadam-kadam (visual)
 9. note: C++ aur Java: kya alag hai
10. misconception: Galat-fehmi: 'ad-hoc = kismat'
11. interview: Contest me kaise pehchaanein
12. summary: Saar aur revision card
C++ notes (Hinglish): Brute ke liye next_permutation / bitmask; output bada ho to ek string.
Java notes (Hinglish): Brute recursion se; output StringBuilder me.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S11/constructive-and-adhoc-hard/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `interactive-problems-advanced`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S11 · interactive-problems-advanced
stage: S11, CP 3: Expert se Candidate Master (CF 1900-2200)
stage target: CF 1900-2200 (Expert → Candidate Master) · ICPC regional ke hard sawaal
module: s11-problem-solving-2000 (module 7 of 7 in S11); curriculum title: 2000 par problem solving
placement.module (English, use exactly): Problem solving at 2000
chapter: interactive-problems-advanced (chapter 2 of 5 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Interactive problems II: adaptive judge aur query budget
position base: 100 (the lesson at position 100; its problems at 101-110, easiest first)
problems: 10 = L3 10 (hard)
problem positions by level: L3 at 101-110
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1900-2300 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): interactive-problems-intro, ladder-1700-1900
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- hilltop-in-terrain-grid (S4, L3): "Trace a Peak Search on Columns of a Grid" · topics: binary-search, matrix, arrays · patterns: peak-finding, binary-search-on-columns, precompute-per-column, invariant-proof
- kth-across-three-counters (S4, L3): "Kth Smallest From Prefixes of Three Sorted Lists" · topics: binary-search, arrays, sorting · patterns: binary-search-on-answer, first-true, upper-bound, precompute-counts
- median-of-two-shelves-segments (S4, L3): "Median of Ranges From Two Sorted Arrays" · topics: binary-search, arrays, sorting · patterns: partition-binary-search, first-true, lower-upper-bound
- k-closest-stalls (S4, L2): "K Closest Positions to a Point" · topics: binary-search, arrays · patterns: k-closest-elements, binary-search-window-start
- flattened-grid-search (S4, L2): "Search a Grid Sorted Row by Row" · topics: binary-search, matrices · patterns: grid-as-sorted-list, index-to-row-column
- rotated-shelf-search (S4, L2): "Search in a Rotated Sorted Array" · topics: binary-search, arrays · patterns: rotated-sorted-array, find-the-pivot
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Adaptive interactor ke saamne worst case soch sakta hai
- Query budget se information (bits) ka hisaab laga sakta hai
- Tree/graph par interactive (centroid, tree par binary search) kar sakta hai
- Randomized interactive strategy ka expected query count nikal sakta hai
lesson: about 2,200 words of English and as many of Hinglish; 11 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: 2000+ interactive ka swaad
 2. concept: Information theory: har query kitne bit
 3. concept: Adaptive interactor
 4. concept: Tree aur graph par queries
 5. concept: Randomized strategies
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Galat-fehmi: 'interactor ka jawab hamesha pehle se tay hota hai'
10. interview: Contest me kaise pehchaanein
11. summary: Saar aur revision card
C++ notes (Hinglish): Local interactor + stress (do processes, pipes); har query ke baad flush.
Java notes (Hinglish): Local interactor alag class me; har query ke baad out.flush(); -1 padhte hi turant exit.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S11/interactive-problems-advanced/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `advanced-search-techniques`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S11 · advanced-search-techniques
stage: S11, CP 3: Expert se Candidate Master (CF 1900-2200)
stage target: CF 1900-2200 (Expert → Candidate Master) · ICPC regional ke hard sawaal
module: s11-problem-solving-2000 (module 7 of 7 in S11); curriculum title: 2000 par problem solving
placement.module (English, use exactly): Problem solving at 2000
chapter: advanced-search-techniques (chapter 3 of 5 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Advanced search: parallel binary search, ratio optimization, tree par descend
position base: 200 (the lesson at position 200; its problems at 201-210, easiest first)
problems: 10 = L3 10 (hard)
problem positions by level: L3 at 201-210
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1900-2300 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): binary-search-on-reals-and-ternary, segment-tree-basics, offline-queries
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- p-pairs-closest-heights (S4, L3): "Form P Pairs to Minimise the Largest Difference" · topics: binary-search, sorting, greedy · patterns: binary-search-on-answer, minimise-the-maximum, feasibility-check, greedy-check, exchange-argument
- torches-for-night-patrol (S4, L3): "Longest Time K Torches Can Run on Swappable Batteries" · topics: binary-search, sorting, prefix-sums, greedy · patterns: binary-search-on-answer, maximise-the-answer, feasibility-check, capped-sum-check, exchange-or-wrap-around-proof
- letters-erased-still-hidden (S4, L3): "Last Deletion After Which a Subsequence Survives" · topics: binary-search, strings, two-pointers · patterns: binary-search-on-answer, last-true, subsequence-check, time-stamps
- kth-call-in-tree (S5, L2): "Argument of the K-th Call in a Recursion" · topics: recursion · patterns: recursion-tree, leap-of-faith, call-count
- boss-chain-depths (S5, L2): "Depth of Every Employee Below Top Bosses" · topics: recursion, arrays · patterns: leap-of-faith, deep-recursion, memoization
- bead-necklace-count (S5, L2): "Count Red Beads in a Recursive String" · topics: recursion, divide-and-conquer · patterns: leap-of-faith, recursion-tree, halving, call-count
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Unimodal function par ternary search (integer aur real) kar sakta hai
- Parallel binary search se kai queries ka jawab ek saath dhoondh sakta hai
- Ratio optimization ke liye binary search on answer (Dinkelbach ki jhalak) kar sakta hai
- Two pointers ko kai dimensions me laga sakta hai
lesson: about 2,200 words of English and as many of Hinglish; 11 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: binary search ka agla level
 2. concept: Ternary search ka dohraao aur plateau ka jaal
 3. concept: Parallel binary search: kai queries ek saath
 4. concept: Ratio optimization: binary search on answer (Dinkelbach ki jhalak)
 5. concept: Segment tree / BIT par descend: k-th aur pehla index
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Galat-fehmi: 'ternary search har function par chalta hai'
10. interview: Contest me kaise pehchaanein
11. summary: Saar aur revision card
C++ notes (Hinglish): Parallel BS me queries ko mid se bucket (vector<vector<int>>) karo.
Java notes (Hinglish): Buckets ke liye count + flat int[] (CSR), ArrayList[] se bacho.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S11/advanced-search-techniques/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `greedy-dp-and-counting-2000`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S11 · greedy-dp-and-counting-2000
stage: S11, CP 3: Expert se Candidate Master (CF 1900-2200)
stage target: CF 1900-2200 (Expert → Candidate Master) · ICPC regional ke hard sawaal
module: s11-problem-solving-2000 (module 7 of 7 in S11); curriculum title: 2000 par problem solving
placement.module (English, use exactly): Problem solving at 2000
chapter: greedy-dp-and-counting-2000 (chapter 4 of 5 in this module)
chapter title in the curriculum (Hinglish; write your own English title): 2000 par greedy, DP aur ginti: chhota state, exchange + DP, contribution
position base: 300 (the lesson at position 300; its problems at 301-318, easiest first)
problems: 18 = L3 18 (hard)
problem positions by level: L3 at 301-318
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1900-2300 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): ladder-1700-1900, advanced-dp-states, combinatorics-basics
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- worst-road-count-on-tanker-route (S6, L3): "Costliest Road on a Tree Path and Its Count" · topics: graphs, trees, union-find · patterns: kruskal, binary-lifting, path-maximum
- smallest-cost-spread-road-plan (S6, L3): "Connect Villages with the Smallest Cost Spread" · topics: graphs, greedy, union-find · patterns: kruskal, sliding-window, dsu
- cheapest-plan-after-every-survey (S6, L2): "Cheapest Village Network After Each New Road" · topics: graphs, greedy, union-find · patterns: incremental-mst, kruskal, dsu
- longest-rule-list-that-works (S6, L3): "Longest Prefix of Rules That Has No Cycle" · topics: graphs, topological-sort, binary-search, heap · patterns: binary-search-on-answer, topological-sort, min-heap
- earliest-and-latest-gate-turn (S6, L3): "Earliest and Latest Position in Any Topological Order" · topics: graphs, topological-sort, bitset · patterns: topological-sort, reachability, bitset
- ant-nest-least-late-room (S6, L3): "Smallest Maximum Lateness with Task Dependencies" · topics: graphs, topological-sort, greedy, heap · patterns: reverse-topological-sort, max-heap, exchange-argument
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Observation se DP ka state chhota karna
- Exchange argument se kram tay karke us par DP chalana
- Contribution counting nCr ke saath karna
- Two pointers/greedy ko brute DP se jaanchna
lesson: about 2,300 words of English and as many of Hinglish; 11 sections; 4 worked examples (each a whole program in C++ and in Java); 6 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: CM performance yahi tay karta hai
 2. concept: DP ka state observation se chhota karo
 3. concept: Exchange argument + DP
 4. concept: Contribution counting nCr ke saath
 5. concept: Do pointers/greedy ko DP se jaancho
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Galat-fehmi: '2000 ke sawaal me hamesha naya algorithm chahiye'
10. interview: Contest me kaise pehchaanein
11. summary: Saar aur revision card
C++ notes (Hinglish): Brute DP + stress script se greedy jaancho; factorial tables pehle se.
Java notes (Hinglish): DP ko do `long[]` rolling rows me (2D `long[][]` har row object hai, bhaari); exchange wala sort `long` key me pack karke primitive sort; brute DP stress ke liye alag static method.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S11/greedy-dp-and-counting-2000/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `ladder-1900-2200`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S11 · ladder-1900-2200
stage: S11, CP 3: Expert se Candidate Master (CF 1900-2200)
stage target: CF 1900-2200 (Expert → Candidate Master) · ICPC regional ke hard sawaal
module: s11-problem-solving-2000 (module 7 of 7 in S11); curriculum title: 2000 par problem solving
placement.module (English, use exactly): Problem solving at 2000
chapter: ladder-1900-2200 (chapter 5 of 5 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Ladder 1900-2200: Candidate Master ka mixed set
position base: 400 (the lesson at position 400; its problems at 401-450, easiest first)
problems: 50 = L3 50 (hard)
problem positions by level: L3 at 401-450
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1900-2200
rating buckets (rating: problems): 1900: 12 · 2000: 14 · 2100: 14 · 2200: 10
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): persistent-segment-tree, treaps-and-implicit-keys, sqrt-decomposition-and-mo, weighted-and-parity-dsu, small-to-large-and-dsu-on-tree, convex-hull-trick-and-li-chao, divide-and-conquer-dp, sos-dp, euler-paths, advanced-counting, primality-and-randomized-algorithms, constructive-and-adhoc-hard, interactive-problems-advanced, advanced-search-techniques, greedy-dp-and-counting-2000, ladder-1700-1900
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- retiring-room-nearest-wanted-number-queue (S6, L3): "Assign the Closest Free Room in Arrival Order" · topics: ordered-set, heaps, simulation · patterns: ordered-set, min-heap, event-simulation
- forest-guard-stretches-pieces-and-share (S6, L3): "Count Pieces After Each Range Reassignment" · topics: ordered-map, intervals · patterns: interval-map, split-and-merge, amortised-erase
- honey-bonus-total-of-top-third (S6, L2): "Running Sum of the Heaviest Third" · topics: ordered-set, running-sum · patterns: two-multisets, rebalance, running-sum
- when-towers-lose-control-room (S6, L3): "When Each Node Loses Its Path to the Root" · topics: dsu, graphs · patterns: disjoint-set-union, offline-reverse, member-lists, deletion-to-insertion
- fest-teams-from-rumours (S6, L3): "Same or Different Teams from Online Rumours" · topics: dsu, math · patterns: disjoint-set-union, parity-dsu, bipartite-online, counting
- students-switching-project-groups (S6, L3): "Merge Groups and Move Single Members Out" · topics: dsu, data-structures · patterns: disjoint-set-union, fresh-node-deletion, component-sizes, component-count
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Bina topic tag ke 1900-2200 band ke sawaalon me sahi technique pehchaane
- Contest jaisi time-limit me sawaalon ka kram aur samay tay kare
- Har galat ya adhoore sawaal ko 24 ghante me upsolve karke galti-diary me likhe
- Is stage ke 10 sabse aam jaal pehchaan kar unse bache
lesson: about 1,300 words of English and as many of Hinglish; 10 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: no
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Is set ka lakshya
 2. concept: Topic chhupa kyun: contest aur interview jaisa abhyaas
 3. concept: Kram aur time plan (kab hint, kab editorial)
 4. concept: Pattern pehchaano: clue se auzaar (nakshaa)
 5. example: Mixed worked examples
 6. misconception: 10 sabse aam galtiyan (is stage ki)
 7. concept: Upsolve aur galti-diary
 8. note: C++ aur Java: jaal ki list
 9. interview: Sawaal-jawab: contest aur interview me
10. summary: Saar aur revision card
C++ notes (Hinglish): Notebook ke templates: lazy segtree, Dinic, NTT, SA; pb_ds jahan order statistics.
Java notes (Hinglish): 2000+ par Java ke TL jaal: Mo/FFT/bade flows me array pools, boxing zero; kab C++ seekhna faydemand, ye faisla.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S11/ladder-1900-2200/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

## S12: Contest craft aur ICPC: team, notebook aur regionals

Target: CF 2000-2200 banaye rakhna · ICPC regional medal-zone.

### S12 module 1: Contest craft II (`s12-contest-craft`)

#### `contest-strategy-individual`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S12 · contest-strategy-individual
stage: S12, Contest craft aur ICPC: team, notebook aur regionals
stage target: CF 2000-2200 banaye rakhna · ICPC regional medal-zone
module: s12-contest-craft (module 1 of 2 in S12); curriculum title: Contest craft
placement.module (English, use exactly): Contest craft II
chapter: contest-strategy-individual (chapter 1 of 2 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Contest strategy: Div 1, Div 2, kram, penalty aur rating ka khel
position base: 0 (the lesson at position 0; its problems at 1-10, easiest first)
problems: 10 = L2 4 (medium) · L3 6 (hard)
problem positions by level: L2 at 1-4 · L3 at 5-10
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1900-2200 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): virtual-contests-and-rating-plan, ladder-1700-1900
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- upsolve-time-budget (S4, L2): "Most Problems Solvable Within a Time Budget" · topics: sorting, prefix-sums, binary-search · patterns: greedy-shortest-first, last-true
- rating-stays-above (S4, L2): "First Contest After Which the Rating Stayed at Target" · topics: binary-search, arrays · patterns: suffix-minimum, first-true
- weakest-category-in-days (S4, L2): "Most Frequent Category in a Range of the Log" · topics: prefix-sums, arrays · patterns: range-count-queries, prefix-count-per-value
- equal-sum-one-swap (S4, L2): "Swap One Pair to Make Two Array Sums Equal" · topics: hashing, math, stress-testing · patterns: target-difference-lookup, parity-check, brute-vs-fast-compare
- shortest-first-vs-best (S4, L2): "Shortest-First Booking Against the Most Possible Bookings" · topics: greedy, sorting, stress-testing · patterns: greedy-counterexample, sort-by-end, brute-vs-fast-compare
- days-between-far-dates (S4, L2): "Number of Days Between Two Dates" · topics: math, dates, stress-testing · patterns: count-from-a-fixed-origin, brute-vs-fast-compare
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Contest ke pehle 10 minute me problems padh kar kram tay kar sakta hai
- Penalty ke hisaab se kab chhodna, kab lagna faisla kar sakta hai
- Pretests vs final tests aur hacking ka faayda/khatra samajh kar khel sakta hai
- Div 1 aur Div 2 ki alag strategy bana sakta hai
lesson: about 1,800 words of English and as many of Hinglish; 11 sections; 2 worked examples (each a whole program in C++ and in Java); 10 quiz questions (5 of them revise the previous stage); dry-run slides: no
previous stage, for the 5 revision questions: S11, CP 3: Expert se Candidate Master (CF 1900-2200); its modules: Advanced data structures · Advanced trees · DP optimizations · Graphs III · Strings III · Maths IV and geometry II · Problem solving at 2000; its chapters: merge-sort-tree-and-dynamic-segment-tree, persistent-segment-tree, treaps-and-implicit-keys, sqrt-decomposition-and-mo, cdq-divide-and-conquer, weighted-and-parity-dsu, rollback-dsu-and-offline-connectivity, small-to-large-and-dsu-on-tree, heavy-light-decomposition, centroid-decomposition, virtual-tree-and-tree-hashing, convex-hull-trick-and-li-chao, divide-and-conquer-dp, knuth-and-aliens-trick, slope-trick-basics, sos-dp, advanced-dp-states, max-flow-and-min-cut, bipartite-matching-hall-and-konig, min-cost-flow-and-assignment, two-sat, biconnected-components-and-block-cut-tree, euler-paths, suffix-array-and-lcp, aho-corasick, suffix-automaton, mobius-and-multiplicative-functions, number-theory-advanced, advanced-counting, fft-and-ntt, linear-algebra-for-cp, primality-and-randomized-algorithms, convex-hull-and-sweep-line, geometry-circles-and-half-planes, constructive-and-adhoc-hard, interactive-problems-advanced, advanced-search-techniques, greedy-dp-and-counting-2000, ladder-1900-2200
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: 2000 ke paas strategy hi farq hai
 2. concept: Pehle 10 minute
 3. concept: Problem order aur score/penalty
 4. concept: Atakne ka niyam: 25 minute, phir agla
 5. concept: Pretests, systests aur hacks
 6. concept: Div 1 vs Div 2
 7. example: Hal kiye udaharan
 8. note: C++ aur Java: kya alag hai
 9. misconception: Galat-fehmi: 'sabse mushkil pehle karo to zyada points'
10. interview: Contest me kaise pehchaanein
11. summary: Saar aur revision card
C++ notes (Hinglish): Template ko contest se pehle ek baar compile karke rakho; flags (-O2, C++17) judge jaise.
Java notes (Hinglish): Java ka TL margin: bhaari problem par C++ me likhne ka faisla pehle se socho (agar dono aati hain).
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S12/contest-strategy-individual/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `mixed-practice-blind-sets`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S12 · mixed-practice-blind-sets
stage: S12, Contest craft aur ICPC: team, notebook aur regionals
stage target: CF 2000-2200 banaye rakhna · ICPC regional medal-zone
module: s12-contest-craft (module 1 of 2 in S12); curriculum title: Contest craft
placement.module (English, use exactly): Contest craft II
chapter: mixed-practice-blind-sets (chapter 2 of 2 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Blind mixed sets: topic bataye bina (S9-S11 sab)
position base: 100 (the lesson at position 100; its problems at 101-133, easiest first)
problems: 33 = L3 31 (hard) · L4 2 (hard)
problem positions by level: L3 at 101-131 · L4 at 132-133
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1800-2400
rating buckets (rating: problems): 1800: 5 · 1900: 6 · 2000: 7 · 2100: 7 · 2200: 6 · 2400: 2 (stretch)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): ladder-1900-2200, contest-strategy-individual
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- retiring-room-nearest-wanted-number-queue (S6, L3): "Assign the Closest Free Room in Arrival Order" · topics: ordered-set, heaps, simulation · patterns: ordered-set, min-heap, event-simulation
- forest-guard-stretches-pieces-and-share (S6, L3): "Count Pieces After Each Range Reassignment" · topics: ordered-map, intervals · patterns: interval-map, split-and-merge, amortised-erase
- honey-bonus-total-of-top-third (S6, L2): "Running Sum of the Heaviest Third" · topics: ordered-set, running-sum · patterns: two-multisets, rebalance, running-sum
- when-towers-lose-control-room (S6, L3): "When Each Node Loses Its Path to the Root" · topics: dsu, graphs · patterns: disjoint-set-union, offline-reverse, member-lists, deletion-to-insertion
- fest-teams-from-rumours (S6, L3): "Same or Different Teams from Online Rumours" · topics: dsu, math · patterns: disjoint-set-union, parity-dsu, bipartite-online, counting
- students-switching-project-groups (S6, L3): "Merge Groups and Move Single Members Out" · topics: dsu, data-structures · patterns: disjoint-set-union, fresh-node-deletion, component-sizes, component-count
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Bina topic tag ke 1800-2300 band ke sawaalon me sahi technique pehchaane
- Contest jaisi time-limit me sawaalon ka kram aur samay tay kare
- Har galat ya adhoore sawaal ko 24 ghante me upsolve karke galti-diary me likhe
- Is stage ke 10 sabse aam jaal pehchaan kar unse bache
lesson: about 1,300 words of English and as many of Hinglish; 10 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: no
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Is set ka lakshya
 2. concept: Topic chhupa kyun: contest aur interview jaisa abhyaas
 3. concept: Kram aur time plan (kab hint, kab editorial)
 4. concept: Pattern pehchaano: clue se auzaar (nakshaa)
 5. example: Mixed worked examples
 6. misconception: 10 sabse aam galtiyan (is stage ki)
 7. concept: Upsolve aur galti-diary
 8. note: C++ aur Java: jaal ki list
 9. interview: Sawaal-jawab: contest aur interview me
10. summary: Saar aur revision card
C++ notes (Hinglish): Har set ke baad library me jo kaam aaya uska tested snippet jodo.
Java notes (Hinglish): Har set ke baad: kahan Java TL ke paas tha, wo galti-diary me.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S12/mixed-practice-blind-sets/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

### S12 module 2: ICPC team practice (`s12-icpc`)

#### `icpc-notebook`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S12 · icpc-notebook
stage: S12, Contest craft aur ICPC: team, notebook aur regionals
stage target: CF 2000-2200 banaye rakhna · ICPC regional medal-zone
module: s12-icpc (module 2 of 2 in S12); curriculum title: ICPC team practice
placement.module (English, use exactly): ICPC team practice
chapter: icpc-notebook (chapter 1 of 3 in this module)
chapter title in the curriculum (Hinglish; write your own English title): ICPC notebook: team ka 25-page reference document
position base: 0 (the lesson at position 0; its problems at 1-9, easiest first)
problems: 9 = L3 9 (hard)
problem positions by level: L3 at 1-9
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): - (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): team-roles-and-strategy, stress-testing-advanced-and-templates, cdq-divide-and-conquer, heavy-light-decomposition, centroid-decomposition, virtual-tree-and-tree-hashing, min-cost-flow-and-assignment, two-sat, biconnected-components-and-block-cut-tree, suffix-automaton, mobius-and-multiplicative-functions, fft-and-ntt, linear-algebra-for-cp, geometry-circles-and-half-planes
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- equal-sum-one-swap (S4, L2): "Swap One Pair to Make Two Array Sums Equal" · topics: hashing, math, stress-testing · patterns: target-difference-lookup, parity-check, brute-vs-fast-compare
- shortest-first-vs-best (S4, L2): "Shortest-First Booking Against the Most Possible Bookings" · topics: greedy, sorting, stress-testing · patterns: greedy-counterexample, sort-by-end, brute-vs-fast-compare
- days-between-far-dates (S4, L2): "Number of Days Between Two Dates" · topics: math, dates, stress-testing · patterns: count-from-a-fixed-origin, brute-vs-fast-compare
- shared-trench-from-any-substation (S6, L3): "Shared Length of Two Tree Paths from One Source" · topics: trees, graphs · patterns: lowest-common-ancestor, binary-lifting, tree-distance
- headworks-site-with-least-relining (S6, L3): "Best Root with the Fewest Edge Metres Reversed" · topics: trees, graphs, dynamic-programming · patterns: rerooting, edge-direction
- longest-test-route-one-old-cable (S6, L2): "Longest Tree Path with at Most One Old Edge" · topics: trees, graphs, dynamic-programming · patterns: tree-dp, tree-diameter
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Team notebook (aam taur par 25 page tak; regional ke niyam dekho) me kya rakhein plan kar sakta hai
- Har snippet ko tested aur chhota rakh sakta hai
- C++ aur Java snippets ka chunaav kar sakta hai
- Notebook se tez type karne ka abhyaas kar sakta hai
- Har snippet ko uske sikhane wale chapter se jodna; black-box snippets (blossom matching, simplex, Berlekamp-Massey) ka sirf use aur test karna
lesson: about 1,800 words of English and as many of Hinglish; 12 sections; 2 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: no
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: 5 ghante me Dinic yaad se nahi likhte
 2. concept: Kya rakhein: DS, graphs, strings, maths, geometry
 3. concept: Har snippet ka test
 4. concept: Layout aur index
 5. concept: Type karne ka abhyaas
 6. concept: Snippet → chapter nakshaa
 7. concept: Black-box snippets (bina chapter ke, sirf usage + test)
 8. example: Hal kiye udaharan
 9. note: C++ aur Java: kya alag hai
10. misconception: Galat-fehmi: 'notebook jitna mota, utna achha'
11. interview: Sawaal-jawab
12. summary: Saar aur revision card
C++ notes (Hinglish): Snippets C++17 me, bits/stdc++ ke saath, macros kam.
Java notes (Hinglish): BigInteger, BigDecimal aur geometry snippets Java me; baaki C++ me.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S12/icpc-notebook/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `icpc-problem-archetypes`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S12 · icpc-problem-archetypes
stage: S12, Contest craft aur ICPC: team, notebook aur regionals
stage target: CF 2000-2200 banaye rakhna · ICPC regional medal-zone
module: s12-icpc (module 2 of 2 in S12); curriculum title: ICPC team practice
placement.module (English, use exactly): ICPC team practice
chapter: icpc-problem-archetypes (chapter 2 of 3 in this module)
chapter title in the curriculum (Hinglish; write your own English title): ICPC ke khaas prakaar: geometry, lambi implementation, ad-hoc, format
position base: 100 (the lesson at position 100; its problems at 101-112, easiest first)
problems: 12 = L2 2 (medium) · L3 8 (hard) · L4 2 (hard)
problem positions by level: L2 at 101-102 · L3 at 103-110 · L4 at 111-112
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1900-2400 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): icpc-notebook, big-integers-and-precision, convex-hull-and-sweep-line, geometry-circles-and-half-planes
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- handshakes-big (S1, L1): "Count Handshakes Among a Huge Group" · topics: integer-overflow, math, arithmetic · patterns: closed-form-formula, multiply-before-divide, choose-type-by-range
- chessboard-squares-big (S1, L1): "Count All Squares on an N by N Board" · topics: integer-overflow, math, arithmetic · patterns: closed-form-formula, multiply-before-divide, choose-type-by-range
- product-mod-billion (S1, L0): "Remainder of a Large Product" · topics: integer-overflow, modulo, arithmetic · patterns: choose-type-by-range, mod-of-product
- stretch-product-queries-mod (S4, L2): "Range Product Queries Modulo a Prime" · topics: modular-arithmetic, prefix-sums, math · patterns: prefix-products, modular-inverse, range-queries
- divisor-sum-from-factorization (S4, L2): "Count and Sum of Divisors from Prime Factors" · topics: modular-arithmetic, number-theory, math · patterns: modular-inverse, geometric-series-mod, fast-power
- repeated-squaring-steps (S4, L2): "Value After K Rounds of Squaring Modulo a Prime" · topics: modular-arithmetic, math · patterns: fast-power, fermat-exponent-reduction
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Geometry-heavy sawaal ka kram
- Lambi implementation ko team me baantna
- Ad-hoc sawaal me observation
- Output format ke jaal
lesson: about 2,000 words of English and as many of Hinglish; 11 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun zaroori hai
 2. concept: Geometry-heavy
 3. concept: Lambi implementation
 4. concept: Ad-hoc
 5. concept: Format
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Aam galtiyan aur galat-fehmiyan
10. interview: Contest me kaise pehchaanein
11. summary: Saar aur revision card
C++ notes (Hinglish): Geometry apne tested notebook snippets se (long double + eps); lambi implementation me struct aur chhote functions; format ke liye printf precision.
Java notes (Hinglish): Geometry snippets long predicates + double doori ke saath; BigInteger/BigDecimal jahan precision chahiye; output ke liye String.format ki jagah StringBuilder + apna formatter (tez).
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S12/icpc-problem-archetypes/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `icpc-mock-regionals`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S12 · icpc-mock-regionals
stage: S12, Contest craft aur ICPC: team, notebook aur regionals
stage target: CF 2000-2200 banaye rakhna · ICPC regional medal-zone
module: s12-icpc (module 2 of 2 in S12); curriculum title: ICPC team practice
placement.module (English, use exactly): ICPC team practice
chapter: icpc-mock-regionals (chapter 3 of 3 in this module)
chapter title in the curriculum (Hinglish; write your own English title): ICPC mock regionals: 3 poore 5-ghante ke set
position base: 200 (the lesson at position 200; its problems at 201-236, easiest first)
problems: 36 = L2 12 (medium) · L3 18 (hard) · L4 6 (hard)
problem positions by level: L2 at 201-212 · L3 at 213-230 · L4 at 231-236
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 1400-2400 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): icpc-problem-archetypes, mixed-practice-blind-sets
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- handshakes-big (S1, L1): "Count Handshakes Among a Huge Group" · topics: integer-overflow, math, arithmetic · patterns: closed-form-formula, multiply-before-divide, choose-type-by-range
- chessboard-squares-big (S1, L1): "Count All Squares on an N by N Board" · topics: integer-overflow, math, arithmetic · patterns: closed-form-formula, multiply-before-divide, choose-type-by-range
- product-mod-billion (S1, L0): "Remainder of a Large Product" · topics: integer-overflow, modulo, arithmetic · patterns: choose-type-by-range, mod-of-product
- stretch-product-queries-mod (S4, L2): "Range Product Queries Modulo a Prime" · topics: modular-arithmetic, prefix-sums, math · patterns: prefix-products, modular-inverse, range-queries
- divisor-sum-from-factorization (S4, L2): "Count and Sum of Divisors from Prime Factors" · topics: modular-arithmetic, number-theory, math · patterns: modular-inverse, geometric-series-mod, fast-power
- repeated-squaring-steps (S4, L2): "Value After K Rounds of Squaring Modulo a Prime" · topics: modular-arithmetic, math · patterns: fast-power, fermat-exponent-reduction
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- 5 ghante ka team mock (12 problems) chala sakta hai
- Mock ke baad post-mortem (samay, galti, roles) kar sakta hai
- 3 mocks ke trend se team ki kamzori dhoondh sakta hai
lesson: about 1,400 words of English and as many of Hinglish; 8 sections; 2 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: no
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: asli din jaisa abhyaas
 2. concept: Mock kaise chalayein
 3. concept: Post-mortem template
 4. example: Hal kiye udaharan
 5. note: C++ aur Java: kya alag hai
 6. misconception: Aam galtiyan aur galat-fehmiyan
 7. interview: Contest me kaise pehchaanein
 8. summary: Saar aur revision card
C++ notes (Hinglish): Mock me ek hi computer: C++ template pehle se type karke rakhna mana (asli niyam jaisa).
Java notes (Hinglish): Java member ke liye compile/run commands judge jaise pehle se pata.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S12/icpc-mock-regionals/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

## S13: CP 4: Candidate Master se Master (CF 2200-2500)

Target: CF 2200-2500 (Candidate Master → Master).

### S13 module 1: Hard ad hoc, constructive and games (`s13-hard-adhoc`)

#### `invariants-and-extremal-hard`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S13 · invariants-and-extremal-hard
stage: S13, CP 4: Candidate Master se Master (CF 2200-2500)
stage target: CF 2200-2500 (Candidate Master → Master)
module: s13-hard-adhoc (module 1 of 6 in S13); curriculum title: Hard ad-hoc, constructive aur games
placement.module (English, use exactly): Hard ad hoc, constructive and games
chapter: invariants-and-extremal-hard (chapter 1 of 4 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Invariant aur extremal soch: 2200+
position base: 0 (the lesson at position 0; its problems at 1-20, easiest first)
problems: 20 = L3 8 (hard) · L4 12 (hard)
problem positions by level: L3 at 1-8 · L4 at 9-20
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2200-2500 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): constructive-and-adhoc-hard, ladder-1900-2200
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- diverse-gcd-grid (S4, L2): "Grid Whose Row and Column GCDs Are All Different" · topics: constructive, gcd, number-theory, multiple-test-cases · patterns: lower-bound-then-match, direct-construction, print-any
- odd-sum-blocks-split (S4, L2): "Split Into Exactly K Blocks With Odd Sums" · topics: constructive, parity, multiple-test-cases · patterns: parity-invariant, direct-construction, print-any
- k-distinct-gaps-order (S4, L2): "Permutation With Exactly K Different Gaps" · topics: constructive, permutations, multiple-test-cases · patterns: zig-zag, direct-construction, print-any
- exactly-k-prime-factors (S4, L2): "Count Numbers with K Distinct Prime Factors" · topics: number-theory, prefix-sums · patterns: sieve-of-eratosthenes, count-over-multiples, prefix-count-queries
- square-product-pairs (S4, L2): "Count Pairs Whose Product is a Perfect Square" · topics: number-theory, hashing · patterns: smallest-prime-factor-sieve, square-free-part, count-equal-pairs
- factorial-divisible-power (S4, L2): "Largest Power of M Dividing N Factorial" · topics: number-theory, math · patterns: legendre-formula, prime-factorization, sieve-of-eratosthenes
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Chhupa invariant ya monovariant khud dhoondhna
- Extremal element ya kinaare ke case se proof banana
- Operation ke asar ko chhoti state me badalna
- Chhote case ke brute se conjecture aur uska proof
lesson: about 2,400 words of English and as many of Hinglish; 11 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions (5 of them revise the previous stage); dry-run slides: yes, at least 1
previous stage, for the 5 revision questions: S12, Contest craft aur ICPC: team, notebook aur regionals; its modules: Contest craft II · ICPC team practice; its chapters: contest-strategy-individual, mixed-practice-blind-sets, icpc-notebook, icpc-problem-archetypes, icpc-mock-regionals
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: 2200+ par iska kaam
 2. concept: Invariant aur monovariant
 3. concept: Extremal principle gehraai me
 4. concept: Operation ko ulta chalana
 5. concept: Brute se conjecture, phir proof
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Galat-fehmi: 'template yaad hai to sawaal ho jaayega'
10. interview: Contest me kaise pehchaanein
11. summary: Saar aur revision card
C++ notes (Hinglish): Conjecture ke liye brute + set<vector<int>>.
Java notes (Hinglish): Brute me HashSet of long hash.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S13/invariants-and-extremal-hard/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `constructive-hard`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S13 · constructive-hard
stage: S13, CP 4: Candidate Master se Master (CF 2200-2500)
stage target: CF 2200-2500 (Candidate Master → Master)
module: s13-hard-adhoc (module 1 of 6 in S13); curriculum title: Hard ad-hoc, constructive aur games
placement.module (English, use exactly): Hard ad hoc, constructive and games
chapter: constructive-hard (chapter 2 of 4 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Constructive: hadd tak ki rachna
position base: 100 (the lesson at position 100; its problems at 101-122, easiest first)
problems: 22 = L3 9 (hard) · L4 13 (hard)
problem positions by level: L3 at 101-109 · L4 at 110-122
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2200-2500 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): constructive-and-adhoc-hard
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- diverse-gcd-grid (S4, L2): "Grid Whose Row and Column GCDs Are All Different" · topics: constructive, gcd, number-theory, multiple-test-cases · patterns: lower-bound-then-match, direct-construction, print-any
- odd-sum-blocks-split (S4, L2): "Split Into Exactly K Blocks With Odd Sums" · topics: constructive, parity, multiple-test-cases · patterns: parity-invariant, direct-construction, print-any
- k-distinct-gaps-order (S4, L2): "Permutation With Exactly K Different Gaps" · topics: constructive, permutations, multiple-test-cases · patterns: zig-zag, direct-construction, print-any
- exactly-k-prime-factors (S4, L2): "Count Numbers with K Distinct Prime Factors" · topics: number-theory, prefix-sums · patterns: sieve-of-eratosthenes, count-over-multiples, prefix-count-queries
- square-product-pairs (S4, L2): "Count Pairs Whose Product is a Perfect Square" · topics: number-theory, hashing · patterns: smallest-prime-factor-sieve, square-free-part, count-equal-pairs
- factorial-divisible-power (S4, L2): "Largest Power of M Dividing N Factorial" · topics: number-theory, math · patterns: legendre-formula, prime-factorization, sieve-of-eratosthenes
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Neeche ki hadd (lower bound) sabit karke usi tak pahunchne wali rachna banana
- Recursive aur block wali rachna
- Randomness aur probabilistic method se rachna
- Checker ke saath apni rachna jaanchna
lesson: about 2,400 words of English and as many of Hinglish; 11 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: 2200+ par iska kaam
 2. concept: Lower bound pehle
 3. concept: Block aur recursive rachna
 4. concept: Probabilistic method
 5. concept: Apna checker
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Galat-fehmi: 'template yaad hai to sawaal ho jaayega'
10. interview: Contest me kaise pehchaanein
11. summary: Saar aur revision card
C++ notes (Hinglish): Badi output ek string me.
Java notes (Hinglish): StringBuilder aur ek hi flush.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S13/constructive-hard/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `games-and-interactive-hard`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S13 · games-and-interactive-hard
stage: S13, CP 4: Candidate Master se Master (CF 2200-2500)
stage target: CF 2200-2500 (Candidate Master → Master)
module: s13-hard-adhoc (module 1 of 6 in S13); curriculum title: Hard ad-hoc, constructive aur games
placement.module (English, use exactly): Hard ad hoc, constructive and games
chapter: games-and-interactive-hard (chapter 3 of 4 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Hard games aur query budget
position base: 200 (the lesson at position 200; its problems at 201-212, easiest first)
problems: 12 = L3 5 (hard) · L4 7 (hard)
problem positions by level: L3 at 201-205 · L4 at 206-212
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2200-2500 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): game-theory, interactive-problems-advanced
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- vegetable-truck-one-long-drive (S7, L3): "Cheapest Route with One Extra Long Jump Allowed" · topics: dynamic-programming, arrays · patterns: linear-dp, sliding-window-minimum, monotonic-queue, two-states
- harvester-rentals-with-idle-days (S7, L2): "Most Profit from Fixed Length Jobs with Gaps" · topics: dynamic-programming, arrays · patterns: linear-dp, take-or-skip, prefix-sums
- flooded-field-stone-hops (S7, L2): "Count Ways to Cross with Bounded Jumps" · topics: dynamic-programming, strings · patterns: linear-dp, count-ways, sliding-window-sum
- shortest-stretch-or-at-least-k (S4, L3): "Shortest Subarray With OR at Least K" · topics: bit-manipulation, two-pointers, sliding-window · patterns: per-bit-counts, shrinkable-window, monotone-or
- distinct-or-of-stretches (S4, L3): "Count Distinct OR Values of All Subarrays" · topics: bit-manipulation, arrays · patterns: ors-ending-here, monotone-bitwise-chain, dedupe-adjacent
- closest-xor-pair (S4, L2): "Smallest XOR of Any Pair" · topics: bit-manipulation, sorting · patterns: highest-differing-bit, sort-then-adjacent
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Grundy ko pattern, period aur decomposition se nikaalna
- Adaptive jawaab dene wale ke khilaaf strategy
- Query budget ke information bound se algorithm chunna
lesson: about 2,400 words of English and as many of Hinglish; 10 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: 2200+ par iska kaam
 2. concept: Grundy ka pattern
 3. concept: Strategy stealing aur jodi banana
 4. concept: Query budget aur information bound
 5. example: Hal kiye udaharan (C++ aur Java)
 6. concept: Dry run: kadam-kadam (visual)
 7. note: C++ aur Java: kya alag hai
 8. misconception: Galat-fehmi: 'template yaad hai to sawaal ho jaayega'
 9. interview: Contest me kaise pehchaanein
10. summary: Saar aur revision card
C++ notes (Hinglish): Memo ke liye flat array.
Java notes (Hinglish): Memo ke liye int[]; recursion ho to Thread.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S13/games-and-interactive-hard/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `greedy-with-proof-hard`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S13 · greedy-with-proof-hard
stage: S13, CP 4: Candidate Master se Master (CF 2200-2500)
stage target: CF 2200-2500 (Candidate Master → Master)
module: s13-hard-adhoc (module 1 of 6 in S13); curriculum title: Hard ad-hoc, constructive aur games
placement.module (English, use exactly): Hard ad hoc, constructive and games
chapter: greedy-with-proof-hard (chapter 4 of 4 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Proof wale greedy: matroid aur exchange
position base: 300 (the lesson at position 300; its problems at 301-316, easiest first)
problems: 16 = L3 6 (hard) · L4 10 (hard)
problem positions by level: L3 at 301-306 · L4 at 307-316
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2200-2500 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): greedy-dp-and-counting-2000
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- worst-road-count-on-tanker-route (S6, L3): "Costliest Road on a Tree Path and Its Count" · topics: graphs, trees, union-find · patterns: kruskal, binary-lifting, path-maximum
- smallest-cost-spread-road-plan (S6, L3): "Connect Villages with the Smallest Cost Spread" · topics: graphs, greedy, union-find · patterns: kruskal, sliding-window, dsu
- cheapest-plan-after-every-survey (S6, L2): "Cheapest Village Network After Each New Road" · topics: graphs, greedy, union-find · patterns: incremental-mst, kruskal, dsu
- longest-rule-list-that-works (S6, L3): "Longest Prefix of Rules That Has No Cycle" · topics: graphs, topological-sort, binary-search, heap · patterns: binary-search-on-answer, topological-sort, min-heap
- earliest-and-latest-gate-turn (S6, L3): "Earliest and Latest Position in Any Topological Order" · topics: graphs, topological-sort, bitset · patterns: topological-sort, reachability, bitset
- ant-nest-least-late-room (S6, L3): "Smallest Maximum Lateness with Task Dependencies" · topics: graphs, topological-sort, greedy, heap · patterns: reverse-topological-sort, max-heap, exchange-argument
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Exchange argument ko weighted aur matroid case me lagana
- Regret greedy (heap se faisla palatna)
- Greedy ko min-cost flow ya convexity se samajhna
lesson: about 2,400 words of English and as many of Hinglish; 10 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: 2200+ par iska kaam
 2. concept: Regret greedy
 3. concept: Matroid ki pehchaan
 4. concept: Convexity aur flow se greedy
 5. example: Hal kiye udaharan (C++ aur Java)
 6. concept: Dry run: kadam-kadam (visual)
 7. note: C++ aur Java: kya alag hai
 8. misconception: Galat-fehmi: 'template yaad hai to sawaal ho jaayega'
 9. interview: Contest me kaise pehchaanein
10. summary: Saar aur revision card
C++ notes (Hinglish): priority_queue + lazy deletion.
Java notes (Hinglish): PriorityQueue + lazy deletion, long keys.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S13/greedy-with-proof-hard/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

### S13 module 2: Hard DP (`s13-hard-dp`)

#### `profile-and-plug-dp`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S13 · profile-and-plug-dp
stage: S13, CP 4: Candidate Master se Master (CF 2200-2500)
stage target: CF 2200-2500 (Candidate Master → Master)
module: s13-hard-dp (module 2 of 6 in S13); curriculum title: Hard DP
placement.module (English, use exactly): Hard DP
chapter: profile-and-plug-dp (chapter 1 of 5 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Profile aur plug DP
position base: 0 (the lesson at position 0; its problems at 1-14, easiest first)
problems: 14 = L3 5 (hard) · L4 9 (hard)
problem positions by level: L3 at 1-5 · L4 at 6-14
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2200-2500 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): bitmask-dp, advanced-dp-states
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- wedding-cards-two-cousins (S7, L3): "Split Houses Between Two Riders to Finish Early" · topics: bit-manipulation, dynamic-programming, graphs · patterns: bitmask-dp, two-route-split
- exam-days-hall-rent-longest (S7, L3): "Schedule Clashing Exams with the Least Hall Rent" · topics: bit-manipulation, dynamic-programming · patterns: bitmask-dp, submask-partition
- fishing-boats-in-queue-crates (S7, L3): "Fewest Queued Boats Needed to Carry All Crates" · topics: bit-manipulation, dynamic-programming, greedy · patterns: bitmask-dp, best-pair-state
- farm-machines-and-their-attachments (S7, L3): "Knapsack Where Add-ons Need Their Main Item" · topics: dynamic-programming, arrays · patterns: knapsack-01, dependent-items
- mela-profit-if-one-vendor-leaves (S7, L3): "Knapsack Answer with Each Item Removed in Turn" · topics: dynamic-programming, arrays · patterns: knapsack-01, prefix-suffix-dp
- two-suitcases-for-the-trip-home (S7, L2): "Knapsack with Two Bags" · topics: dynamic-programming, arrays · patterns: knapsack-01, two-bags
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Broken profile se grid DP
- Connectivity state (plug) ko encode karna
- State ko hash karke sirf pahunch wali states rakhna
lesson: about 2,400 words of English and as many of Hinglish; 10 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: 2200+ par iska kaam
 2. concept: Broken profile
 3. concept: Plug aur bracket state
 4. concept: State ka canonical roop
 5. example: Hal kiye udaharan (C++ aur Java)
 6. concept: Dry run: kadam-kadam (visual)
 7. note: C++ aur Java: kya alag hai
 8. misconception: Galat-fehmi: 'template yaad hai to sawaal ho jaayega'
 9. interview: Contest me kaise pehchaanein
10. summary: Saar aur revision card
C++ notes (Hinglish): unordered_map ki jagah apna open-addressing.
Java notes (Hinglish): long keys ka apna hash map.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S13/profile-and-plug-dp/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `dp-of-dp-and-automata`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S13 · dp-of-dp-and-automata
stage: S13, CP 4: Candidate Master se Master (CF 2200-2500)
stage target: CF 2200-2500 (Candidate Master → Master)
module: s13-hard-dp (module 2 of 6 in S13); curriculum title: Hard DP
placement.module (English, use exactly): Hard DP
chapter: dp-of-dp-and-automata (chapter 2 of 5 in this module)
chapter title in the curriculum (Hinglish; write your own English title): DP of DP aur automata par DP
position base: 100 (the lesson at position 100; its problems at 101-113, easiest first)
problems: 13 = L3 5 (hard) · L4 8 (hard)
problem positions by level: L3 at 101-105 · L4 at 106-113
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2200-2500 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): digit-dp, aho-corasick
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- theatre-show-jobs-no-chain-skips (S7, L3): "Jobs That Lie on Every Longest Chain" · topics: dynamic-programming, graphs, topological-sort · patterns: dag-longest-path, critical-path, sweep
- binding-volumes-never-thinner (S7, L3): "Count Splits into Blocks with Non-Decreasing Sums" · topics: dynamic-programming, prefix-sums, two-pointers · patterns: partition-dp, prefix-sum-dp, two-pointers, counting-dp
- bridge-walk-no-two-steep-legs (S7, L3): "Shortest Routes Without Two Steep Legs Together" · topics: dynamic-programming, graphs, shortest-paths · patterns: dag-dp, state-expansion, counting-paths, topological-order
- bus-crews-driver-two-conductors (S6, L3): "Maximum Shared-Prefix Score of One-and-Two Teams" · topics: trie, strings, greedy · patterns: trie, subtree-count, greedy-by-depth
- village-name-one-smudged-letter (S6, L2): "Count Names Matching a Prefix with One Wrong Letter" · topics: trie, strings · patterns: trie, branch-with-one-mismatch
- office-title-longest-rank-ladder (S6, L2): "Longest Chain of Words Where Each Is a Prefix" · topics: trie, strings · patterns: trie, marks-on-path
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Andar wale DP ke vector ko bahar wale ki state banana
- Automaton chhota (minimise) karke ginna
- Digit DP ko automaton ki tarah likhna
lesson: about 2,400 words of English and as many of Hinglish; 10 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: 2200+ par iska kaam
 2. concept: DP of DP
 3. concept: Automaton banao aur chhota karo
 4. concept: Digit par automata
 5. example: Hal kiye udaharan (C++ aur Java)
 6. concept: Dry run: kadam-kadam (visual)
 7. note: C++ aur Java: kya alag hai
 8. misconception: Galat-fehmi: 'template yaad hai to sawaal ho jaayega'
 9. interview: Contest me kaise pehchaanein
10. summary: Saar aur revision card
C++ notes (Hinglish): map<vector,int> se states ko number do.
Java notes (Hinglish): States ko String/long hash se number do.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S13/dp-of-dp-and-automata/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `slope-trick-and-aliens-hard`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S13 · slope-trick-and-aliens-hard
stage: S13, CP 4: Candidate Master se Master (CF 2200-2500)
stage target: CF 2200-2500 (Candidate Master → Master)
module: s13-hard-dp (module 2 of 6 in S13); curriculum title: Hard DP
placement.module (English, use exactly): Hard DP
chapter: slope-trick-and-aliens-hard (chapter 3 of 5 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Slope trick aur aliens: gehraai
position base: 200 (the lesson at position 200; its problems at 201-214, easiest first)
problems: 14 = L3 5 (hard) · L4 9 (hard)
problem positions by level: L3 at 201-205 · L4 at 206-214
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2200-2500 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): slope-trick-basics, knuth-and-aliens-trick
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- repair-desk-urgent-first (S5, L3): "Preemptive Priority Scheduling on One Desk" · topics: heap, simulation, sorting · patterns: event-simulation, greedy-with-heap
- bank-flow-window-median (S5, L3): "Median of Every Window of K Days" · topics: heap, arrays, sliding-window · patterns: two-heaps, running-median, lazy-deletion
- haveli-roof-rainwater (S5, L3): "Trap Rain Water on a 2D Height Grid" · topics: heap, matrix, graphs · patterns: greedy-with-heap
- last-stone-heap (S3, L1): "Weight Left After Smashing the Two Heaviest" · topics: heap, priority-queue, simulation · patterns: repeated-max-extraction
- merge-sorted-streams (S3, L1): "Merge Many Sorted Lists Into One" · topics: heap, priority-queue, merging · patterns: k-way-merge
- rotate-queue-k (S3, L1): "Run Rotate, Remove and Add Commands on a Queue" · topics: queue, deque, simulation · patterns: rotation-mod-size
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Convex function ko do heaps me rakhna, shift aur merge ke saath
- Aliens trick me barabari ka sahi hisaab
- Tree par slope trick
lesson: about 2,400 words of English and as many of Hinglish; 10 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: 2200+ par iska kaam
 2. concept: Convex function ke operations
 3. concept: Aliens me tie ka hisaab
 4. concept: Tree par slope trick
 5. example: Hal kiye udaharan (C++ aur Java)
 6. concept: Dry run: kadam-kadam (visual)
 7. note: C++ aur Java: kya alag hai
 8. misconception: Galat-fehmi: 'template yaad hai to sawaal ho jaayega'
 9. interview: Contest me kaise pehchaanein
10. summary: Saar aur revision card
C++ notes (Hinglish): priority_queue + lazy add.
Java notes (Hinglish): PriorityQueue<Long> dheema: do long heaps khud likho.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S13/slope-trick-and-aliens-hard/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `state-reduction-dp`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S13 · state-reduction-dp
stage: S13, CP 4: Candidate Master se Master (CF 2200-2500)
stage target: CF 2200-2500 (Candidate Master → Master)
module: s13-hard-dp (module 2 of 6 in S13); curriculum title: Hard DP
placement.module (English, use exactly): Hard DP
chapter: state-reduction-dp (chapter 4 of 5 in this module)
chapter title in the curriculum (Hinglish; write your own English title): State ghatana: monotone, exchange aur observation se
position base: 300 (the lesson at position 300; its problems at 301-314, easiest first)
problems: 14 = L3 5 (hard) · L4 9 (hard)
problem positions by level: L3 at 301-305 · L4 at 306-314
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2200-2500 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): divide-and-conquer-dp, dp-with-data-structures
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- cricket-circle-merge-gap-cost (S7, L3): "Merge Adjacent Groups in a Circle at Least Cost" · topics: dynamic-programming · patterns: interval-dp, circular-interval, merge-cost
- wedding-table-exact-ribbons (S7, L3): "Best Exactly k Non-Crossing Pairs Around a Circle" · topics: dynamic-programming · patterns: interval-dp, non-crossing-pairs, count-in-state
- boat-nets-current-spoil-least (S7, L3): "Visit All Points with Least Waiting Loss" · topics: dynamic-programming · patterns: interval-dp, two-ended-state
- travel-kth-longest-tour (S7, L3): "K-th Smallest Longest Common Subsequence" · topics: dynamic-programming, strings · patterns: two-string-dp, counting-distinct, kth-lexicographic
- border-beads-mirror-through-each (S7, L3): "Longest Palindromic Subsequence Through Each Position" · topics: dynamic-programming, strings · patterns: interval-dp, lcs-with-reverse, inside-outside
- festival-garland-count-shortest (S7, L2): "Count the Shortest Common Supersequences" · topics: dynamic-programming, strings · patterns: two-string-dp, counting, shortest-common-supersequence
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Bekaar state ko proof ke saath hatana
- Answer aur state ki adla-badli
- Amortised state (jod seemit) pehchaanna
- DP ko data structure ke saath tez karna
lesson: about 2,400 words of English and as many of Hinglish; 10 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: 2200+ par iska kaam
 2. concept: Answer ko state banao
 3. concept: Jod seemit to alag values kam
 4. concept: Monotone faisla
 5. example: Hal kiye udaharan (C++ aur Java)
 6. concept: Dry run: kadam-kadam (visual)
 7. note: C++ aur Java: kya alag hai
 8. misconception: Galat-fehmi: 'template yaad hai to sawaal ho jaayega'
 9. interview: Contest me kaise pehchaanein
10. summary: Saar aur revision card
C++ notes (Hinglish): Rolling arrays.
Java notes (Hinglish): Flat long[] aur rolling.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S13/state-reduction-dp/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `tree-dp-hard`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S13 · tree-dp-hard
stage: S13, CP 4: Candidate Master se Master (CF 2200-2500)
stage target: CF 2200-2500 (Candidate Master → Master)
module: s13-hard-dp (module 2 of 6 in S13); curriculum title: Hard DP
placement.module (English, use exactly): Hard DP
chapter: tree-dp-hard (chapter 5 of 5 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Hard tree DP
position base: 400 (the lesson at position 400; its problems at 401-410, easiest first)
problems: 10 = L3 4 (hard) · L4 6 (hard)
problem positions by level: L3 at 401-404 · L4 at 405-410
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2200-2500 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): small-to-large-and-dsu-on-tree, tree-dp-and-rerooting
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- pottery-channels-one-free-reversal (S7, L3): "Best Tree Root to Reverse Edges with One Free" · topics: trees, dynamic-programming · patterns: rerooting, subtree-dp
- theatre-aisle-guards-marked-spots (S7, L3): "Cheapest Guards to Watch Marked Tree Nodes" · topics: trees, dynamic-programming · patterns: tree-dp, dominating-set, state-per-node
- single-summit-trek-most-camps (S7, L3): "Longest Tree Path That Rises Then Falls" · topics: trees, dynamic-programming · patterns: tree-dp, diameter, state-per-node
- shared-trench-from-any-substation (S6, L3): "Shared Length of Two Tree Paths from One Source" · topics: trees, graphs · patterns: lowest-common-ancestor, binary-lifting, tree-distance
- headworks-site-with-least-relining (S6, L3): "Best Root with the Fewest Edge Metres Reversed" · topics: trees, graphs, dynamic-programming · patterns: rerooting, edge-direction
- longest-test-route-one-old-cable (S6, L2): "Longest Tree Path with at Most One Old Edge" · topics: trees, graphs, dynamic-programming · patterns: tree-dp, tree-diameter
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Gehraai wale DP me long-path merge
- Knapsack on tree ka sahi cost
- Virtual tree par DP
- Rerooting jab ulta karna mumkin na ho
lesson: about 2,400 words of English and as many of Hinglish; 10 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: 2200+ par iska kaam
 2. concept: Long-path merge
 3. concept: Tree knapsack ka cost
 4. concept: Virtual tree par DP
 5. example: Hal kiye udaharan (C++ aur Java)
 6. concept: Dry run: kadam-kadam (visual)
 7. note: C++ aur Java: kya alag hai
 8. misconception: Galat-fehmi: 'template yaad hai to sawaal ho jaayega'
 9. interview: Contest me kaise pehchaanein
10. summary: Saar aur revision card
C++ notes (Hinglish): Pointer se long-path arrays.
Java notes (Hinglish): Ek bada array aur offset.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S13/tree-dp-hard/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

### S13 module 3: Data structures together (`s13-mixed-ds`)

#### `tree-queries-hard`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S13 · tree-queries-hard
stage: S13, CP 4: Candidate Master se Master (CF 2200-2500)
stage target: CF 2200-2500 (Candidate Master → Master)
module: s13-mixed-ds (module 3 of 6 in S13); curriculum title: Data structures milakar
placement.module (English, use exactly): Data structures together
chapter: tree-queries-hard (chapter 1 of 4 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Tree queries: HLD, centroid aur segment tree saath
position base: 0 (the lesson at position 0; its problems at 1-14, easiest first)
problems: 14 = L3 6 (hard) · L4 8 (hard)
problem positions by level: L3 at 1-6 · L4 at 7-14
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2200-2500 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): heavy-light-decomposition, centroid-decomposition
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- trolley-visits-listed-stations-any-end (S6, L3): "Shortest Walk Visiting All Listed Tree Nodes" · topics: trees, graphs · patterns: union-of-paths, parent-map, leave-the-longest-way-open
- whistle-relay-from-many-towers (S6, L3): "Farthest Distance from Each Queried Tree Node" · topics: trees, graphs · patterns: tree-diameter-ends, eccentricity, offline-queries
- three-sisters-least-travel-house (S6, L2): "Meeting Node with the Smallest Total Distance to Three" · topics: trees, recursion · patterns: median-of-three, lowest-common-ancestor, tree-distance
- shared-trench-from-any-substation (S6, L3): "Shared Length of Two Tree Paths from One Source" · topics: trees, graphs · patterns: lowest-common-ancestor, binary-lifting, tree-distance
- headworks-site-with-least-relining (S6, L3): "Best Root with the Fewest Edge Metres Reversed" · topics: trees, graphs, dynamic-programming · patterns: rerooting, edge-direction
- longest-test-route-one-old-cable (S6, L2): "Longest Tree Path with at Most One Old Edge" · topics: trees, graphs, dynamic-programming · patterns: tree-dp, tree-diameter
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Path aur subtree dono updates ek structure me
- Non-commutative path queries
- Centroid tree par updates
lesson: about 2,400 words of English and as many of Hinglish; 10 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: 2200+ par iska kaam
 2. concept: HLD + lazy ke mel
 3. concept: Kram wala merge
 4. concept: Centroid tree par online updates
 5. example: Hal kiye udaharan (C++ aur Java)
 6. concept: Dry run: kadam-kadam (visual)
 7. note: C++ aur Java: kya alag hai
 8. misconception: Galat-fehmi: 'template yaad hai to sawaal ho jaayega'
 9. interview: Contest me kaise pehchaanein
10. summary: Saar aur revision card
C++ notes (Hinglish): Iterative HLD.
Java notes (Hinglish): Iterative DFS, flat arrays.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S13/tree-queries-hard/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `persistent-and-offline-hard`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S13 · persistent-and-offline-hard
stage: S13, CP 4: Candidate Master se Master (CF 2200-2500)
stage target: CF 2200-2500 (Candidate Master → Master)
module: s13-mixed-ds (module 3 of 6 in S13); curriculum title: Data structures milakar
placement.module (English, use exactly): Data structures together
chapter: persistent-and-offline-hard (chapter 2 of 4 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Persistent aur offline divide and conquer
position base: 100 (the lesson at position 100; its problems at 101-115, easiest first)
problems: 15 = L3 6 (hard) · L4 9 (hard)
problem positions by level: L3 at 101-106 · L4 at 107-115
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2200-2500 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): persistent-segment-tree, cdq-divide-and-conquer, rollback-dsu-and-offline-connectivity
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- crossing-ropes-count (S5, L3): "Count Inversions After Each Swap" · topics: sorting, divide-and-conquer, recursion · patterns: inversion-count, count-during-merge, merge-sort
- merge-k-sorted-lists-small (S5, L2): "Merge K Sorted Lists in Pairwise Rounds" · topics: sorting, divide-and-conquer, recursion · patterns: merge-two-sorted, bottom-up-merge, merge-sort
- stable-marksheet-sort (S5, L2): "Stable Merit List by Total Marks" · topics: sorting, divide-and-conquer, recursion · patterns: merge-sort, merge-two-sorted, stable-sort
- kth-call-in-tree (S5, L2): "Argument of the K-th Call in a Recursion" · topics: recursion · patterns: recursion-tree, leap-of-faith, call-count
- boss-chain-depths (S5, L2): "Depth of Every Employee Below Top Bosses" · topics: recursion, arrays · patterns: leap-of-faith, deep-recursion, memoization
- bead-necklace-count (S5, L2): "Count Red Beads in a Recursive String" · topics: recursion, divide-and-conquer · patterns: leap-of-faith, recursion-tree, halving, call-count
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Time dimension ko offline D&C se hatana
- Persistent structure ko queries ke kram se bachana
- Parallel binary search
lesson: about 2,400 words of English and as many of Hinglish; 10 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: 2200+ par iska kaam
 2. concept: Time par divide and conquer
 3. concept: Parallel binary search
 4. concept: Persistent trie aur segment tree
 5. example: Hal kiye udaharan (C++ aur Java)
 6. concept: Dry run: kadam-kadam (visual)
 7. note: C++ aur Java: kya alag hai
 8. misconception: Galat-fehmi: 'template yaad hai to sawaal ho jaayega'
 9. interview: Contest me kaise pehchaanein
10. summary: Saar aur revision card
C++ notes (Hinglish): Node pool: static arrays.
Java notes (Hinglish): int[] pools, koi Node object nahi.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S13/persistent-and-offline-hard/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `segment-tree-beats-and-history`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S13 · segment-tree-beats-and-history
stage: S13, CP 4: Candidate Master se Master (CF 2200-2500)
stage target: CF 2200-2500 (Candidate Master → Master)
module: s13-mixed-ds (module 3 of 6 in S13); curriculum title: Data structures milakar
placement.module (English, use exactly): Data structures together
chapter: segment-tree-beats-and-history (chapter 3 of 4 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Segment tree beats aur history sums
position base: 200 (the lesson at position 200; its problems at 201-212, easiest first)
problems: 12 = L3 5 (hard) · L4 7 (hard)
problem positions by level: L3 at 201-205 · L4 at 206-212
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2300-2500 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): segment-tree-lazy-propagation
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- kth-call-in-tree (S5, L2): "Argument of the K-th Call in a Recursion" · topics: recursion · patterns: recursion-tree, leap-of-faith, call-count
- boss-chain-depths (S5, L2): "Depth of Every Employee Below Top Bosses" · topics: recursion, arrays · patterns: leap-of-faith, deep-recursion, memoization
- bead-necklace-count (S5, L2): "Count Red Beads in a Recursive String" · topics: recursion, divide-and-conquer · patterns: leap-of-faith, recursion-tree, halving, call-count
- stock-days-queries (S4, L2): "Sum of Running Totals over a Range" · topics: prefix-sums, arrays · patterns: range-sum-queries, prefix-of-prefix
- min-flips-sorted-signal (S4, L2): "Fewest Flips to Make a Binary String Sorted" · topics: prefix-sums, strings · patterns: prefix-count, split-point
- fair-removal-count (S4, L2): "Removals that Balance Odd and Even Positions" · topics: prefix-sums, arrays · patterns: prefix-sum-by-parity, remove-one-element, split-left-right
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- chmin/chmax updates ka amortised proof
- History sum aur history max ke tags
- Tags ka compose sahi kram me
lesson: about 2,400 words of English and as many of Hinglish; 10 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: 2200+ par iska kaam
 2. concept: Beats: second max
 3. concept: Tags ka compose
 4. concept: History values
 5. example: Hal kiye udaharan (C++ aur Java)
 6. concept: Dry run: kadam-kadam (visual)
 7. note: C++ aur Java: kya alag hai
 8. misconception: Galat-fehmi: 'template yaad hai to sawaal ho jaayega'
 9. interview: Contest me kaise pehchaanein
10. summary: Saar aur revision card
C++ notes (Hinglish): Struct of tags.
Java notes (Hinglish): Tags ke flat long[] arrays.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S13/segment-tree-beats-and-history/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `sqrt-and-bitset-hard`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S13 · sqrt-and-bitset-hard
stage: S13, CP 4: Candidate Master se Master (CF 2200-2500)
stage target: CF 2200-2500 (Candidate Master → Master)
module: s13-mixed-ds (module 3 of 6 in S13); curriculum title: Data structures milakar
placement.module (English, use exactly): Data structures together
chapter: sqrt-and-bitset-hard (chapter 4 of 4 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Sqrt aur bitset: jab log na bane
position base: 300 (the lesson at position 300; its problems at 301-314, easiest first)
problems: 14 = L3 5 (hard) · L4 9 (hard)
problem positions by level: L3 at 301-305 · L4 at 306-314
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2200-2500 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): sqrt-decomposition-and-mo, bitset-optimization
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- three-mela-handcarts-fairest-loads (S7, L3): "Split Weights into Three Groups as Evenly as Possible" · topics: dynamic-programming, arrays · patterns: subset-sum, two-dimensional-reachability, partition, bitset
- farm-pump-skip-neighbour-fields (S7, L2): "Largest Sum at Most t Without Adjacent Elements" · topics: dynamic-programming, arrays · patterns: subset-sum, no-adjacent, bitset
- laddoo-boxes-fewest-packets-leftover (S7, L2): "Fewest Packets That Leave Remainder r" · topics: dynamic-programming, arrays, math · patterns: subset-sum, remainder-dp, fewest-items
- two-corridor-runs-before-the-bell (S6, L1): "Count Two-Edge Paths Within a Time Limit" · topics: graphs, sorting, two-pointers · patterns: adjacency-list, sort-each-list, two-pointers
- shutters-that-leave-one-way-out (S6, L1): "Count Degree-One Nodes After Each Edge Flip" · topics: graphs, matrices, simulation · patterns: adjacency-matrix, degree-count, incremental-update
- rooms-busier-than-their-neighbours (S6, L1): "Nodes with Degree Above Their Neighbours' Average" · topics: graphs, arrays · patterns: degree-count, adjacency-list, integer-comparison
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Heavy-light sizes ka batwara
- Operations ko blocks me rebuild karna
- Bitset se n^2/64
- Mo ke badlav: updates, tree, rollback
lesson: about 2,400 words of English and as many of Hinglish; 11 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: 2200+ par iska kaam
 2. concept: Bade aur chhote ka batwara
 3. concept: Time blocks
 4. concept: Bitset ka hisaab
 5. concept: Mo with rollback
 6. example: Hal kiye udaharan (C++ aur Java)
 7. concept: Dry run: kadam-kadam (visual)
 8. note: C++ aur Java: kya alag hai
 9. misconception: Galat-fehmi: 'template yaad hai to sawaal ho jaayega'
10. interview: Contest me kaise pehchaanein
11. summary: Saar aur revision card
C++ notes (Hinglish): std::bitset aur hand-rolled 64-bit.
Java notes (Hinglish): long[] par haath ka bitset.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S13/sqrt-and-bitset-hard/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

### S13 module 4: Graphs, flows and strings (`s13-graphs-strings`)

#### `min-cut-modelling`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S13 · min-cut-modelling
stage: S13, CP 4: Candidate Master se Master (CF 2200-2500)
stage target: CF 2200-2500 (Candidate Master → Master)
module: s13-graphs-strings (module 4 of 6 in S13); curriculum title: Graphs, flows aur strings
placement.module (English, use exactly): Graphs, flows and strings
chapter: min-cut-modelling (chapter 1 of 4 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Min cut ka modelling
position base: 0 (the lesson at position 0; its problems at 1-14, easiest first)
problems: 14 = L3 5 (hard) · L4 9 (hard)
problem positions by level: L3 at 1-5 · L4 at 6-14
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2200-2500 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): max-flow-and-min-cut, bipartite-matching-hall-and-konig
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- all-ferries-run-except-cancelled (S6, L2): "BFS Distances in the Complement of a Directed Graph" · topics: graphs, bfs · patterns: complement-graph, bfs-levels, unvisited-list
- one-way-boat-lines-fewest-boardings (S6, L2): "Fewest Boardings on One-Way Boat Lines" · topics: graphs, bfs · patterns: bfs-shortest-path, implicit-graph, visited-pruning
- cheapest-pass-within-ride-limit (S6, L2): "Smallest Maximum Edge Level Within K Rides" · topics: graphs, bfs, binary-search · patterns: binary-search-on-answer, bfs-shortest-path
- close-one-lane-to-end-every-loop (S6, L3): "Remove One Directed Edge to Break All Cycles" · topics: graphs, depth-first-search, topological-sort · patterns: directed-cycle, cycle-extraction, in-degree-peeling
- peon-in-the-room-at-the-exact-minute (S6, L2): "Walk Ending at Node R at Time T" · topics: graphs, breadth-first-search · patterns: bfs-on-states, parity, odd-cycle
- shortest-courier-round-from-the-depot (S6, L2): "Shortest Cycle Through the Start Node" · topics: graphs, breadth-first-search · patterns: shortest-cycle, bfs-branch-labels, undirected-cycle
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Project selection aur closure
- Do-label energy ko cut me badalna
- Cut ka structure: kaunse edge har min cut me
lesson: about 2,400 words of English and as many of Hinglish; 10 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: 2200+ par iska kaam
 2. concept: Closure aur project selection
 3. concept: Do label, ek cut
 4. concept: Min cut ka structure
 5. example: Hal kiye udaharan (C++ aur Java)
 6. concept: Dry run: kadam-kadam (visual)
 7. note: C++ aur Java: kya alag hai
 8. misconception: Galat-fehmi: 'template yaad hai to sawaal ho jaayega'
 9. interview: Contest me kaise pehchaanein
10. summary: Saar aur revision card
C++ notes (Hinglish): Dinic template.
Java notes (Hinglish): Dinic flat arrays, BFS/DFS iterative.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S13/min-cut-modelling/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `block-cut-and-dominators`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S13 · block-cut-and-dominators
stage: S13, CP 4: Candidate Master se Master (CF 2200-2500)
stage target: CF 2200-2500 (Candidate Master → Master)
module: s13-graphs-strings (module 4 of 6 in S13); curriculum title: Graphs, flows aur strings
placement.module (English, use exactly): Graphs, flows and strings
chapter: block-cut-and-dominators (chapter 2 of 4 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Block-cut tree, dominators aur DAG ki reachability
position base: 100 (the lesson at position 100; its problems at 101-112, easiest first)
problems: 12 = L3 5 (hard) · L4 7 (hard)
problem positions by level: L3 at 101-105 · L4 at 106-112
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2200-2500 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): biconnected-components-and-block-cut-tree, scc-and-condensation
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- longest-rule-list-that-works (S6, L3): "Longest Prefix of Rules That Has No Cycle" · topics: graphs, topological-sort, binary-search, heap · patterns: binary-search-on-answer, topological-sort, min-heap
- earliest-and-latest-gate-turn (S6, L3): "Earliest and Latest Position in Any Topological Order" · topics: graphs, topological-sort, bitset · patterns: topological-sort, reachability, bitset
- ant-nest-least-late-room (S6, L3): "Smallest Maximum Lateness with Task Dependencies" · topics: graphs, topological-sort, greedy, heap · patterns: reverse-topological-sort, max-heap, exchange-argument
- shared-trench-from-any-substation (S6, L3): "Shared Length of Two Tree Paths from One Source" · topics: trees, graphs · patterns: lowest-common-ancestor, binary-lifting, tree-distance
- headworks-site-with-least-relining (S6, L3): "Best Root with the Fewest Edge Metres Reversed" · topics: trees, graphs, dynamic-programming · patterns: rerooting, edge-direction
- longest-test-route-one-old-cable (S6, L2): "Longest Tree Path with at Most One Old Edge" · topics: trees, graphs, dynamic-programming · patterns: tree-dp, tree-diameter
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Path aur cycle ke sawaal ko block-cut tree par le jaana
- Dominator tree ka istemaal
- Edge add/remove ke baad connectivity
lesson: about 2,400 words of English and as many of Hinglish; 10 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: 2200+ par iska kaam
 2. concept: Block-cut tree par queries
 3. concept: Dominator tree
 4. concept: Online edge add
 5. example: Hal kiye udaharan (C++ aur Java)
 6. concept: Dry run: kadam-kadam (visual)
 7. note: C++ aur Java: kya alag hai
 8. misconception: Galat-fehmi: 'template yaad hai to sawaal ho jaayega'
 9. interview: Contest me kaise pehchaanein
10. summary: Saar aur revision card
C++ notes (Hinglish): Iterative Tarjan.
Java notes (Hinglish): Iterative Tarjan, deep recursion nahi.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S13/block-cut-and-dominators/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `suffix-structures-hard`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S13 · suffix-structures-hard
stage: S13, CP 4: Candidate Master se Master (CF 2200-2500)
stage target: CF 2200-2500 (Candidate Master → Master)
module: s13-graphs-strings (module 4 of 6 in S13); curriculum title: Graphs, flows aur strings
placement.module (English, use exactly): Graphs, flows and strings
chapter: suffix-structures-hard (chapter 3 of 4 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Suffix structures ke hard sawaal
position base: 200 (the lesson at position 200; its problems at 201-214, easiest first)
problems: 14 = L3 6 (hard) · L4 8 (hard)
problem positions by level: L3 at 201-206 · L4 at 207-214
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2200-2500 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): suffix-automaton, suffix-array-and-lcp
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- laddoo-for-children (S4, L2): "Most Children Who Can Get a Big Enough Laddoo" · topics: sorting, greedy, two-pointers · patterns: sort-first, greedy-matching, smallest-that-fits
- unique-jersey-increments (S4, L2): "Fewest Moves to Give Everyone a Different Room" · topics: sorting, greedy · patterns: sort-first, running-next-allowed
- strongest-triangle-frame (S4, L2): "Largest Triangle Perimeter Under a Length Limit" · topics: sorting, greedy · patterns: sort-first, neighbours-after-sorting, offline-queries
- bus-crews-driver-two-conductors (S6, L3): "Maximum Shared-Prefix Score of One-and-Two Teams" · topics: trie, strings, greedy · patterns: trie, subtree-count, greedy-by-depth
- village-name-one-smudged-letter (S6, L2): "Count Names Matching a Prefix with One Wrong Letter" · topics: trie, strings · patterns: trie, branch-with-one-mismatch
- office-title-longest-rank-ladder (S6, L2): "Longest Chain of Words Where Each Is a Prefix" · topics: trie, strings · patterns: trie, marks-on-path
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- SAM ke link tree par DSU/small-to-large
- SA + LCP + sparse table + offline
- Do strings ke beech ginti
lesson: about 2,400 words of English and as many of Hinglish; 10 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: 2200+ par iska kaam
 2. concept: Link tree par queries
 3. concept: SA ke upar offline
 4. concept: Kai strings ek saath
 5. example: Hal kiye udaharan (C++ aur Java)
 6. concept: Dry run: kadam-kadam (visual)
 7. note: C++ aur Java: kya alag hai
 8. misconception: Galat-fehmi: 'template yaad hai to sawaal ho jaayega'
 9. interview: Contest me kaise pehchaanein
10. summary: Saar aur revision card
C++ notes (Hinglish): SAM: array transitions.
Java notes (Hinglish): int[][] ki jagah flat int[].
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S13/suffix-structures-hard/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `matching-and-flow-hard`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S13 · matching-and-flow-hard
stage: S13, CP 4: Candidate Master se Master (CF 2200-2500)
stage target: CF 2200-2500 (Candidate Master → Master)
module: s13-graphs-strings (module 4 of 6 in S13); curriculum title: Graphs, flows aur strings
placement.module (English, use exactly): Graphs, flows and strings
chapter: matching-and-flow-hard (chapter 4 of 4 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Hard matching aur cost flow
position base: 300 (the lesson at position 300; its problems at 301-310, easiest first)
problems: 10 = L3 4 (hard) · L4 6 (hard)
problem positions by level: L3 at 301-304 · L4 at 305-310
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2200-2500 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): min-cost-flow-and-assignment
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- keep-shortest-roads-cheapest-upkeep (S6, L3): "Cheapest Roads That Keep All Shortest Distances" · topics: graphs, shortest-path, greedy · patterns: dijkstra, shortest-path-dag
- smallest-toll-cap-within-deadline (S6, L3): "Smallest Toll Limit That Meets a Deadline" · topics: graphs, shortest-path, binary-search · patterns: binary-search-on-answer, dijkstra
- full-tank-only-truck-fuel (S6, L3): "Cheapest Trip When Pumps Only Fill the Tank Full" · topics: graphs, shortest-path, heap · patterns: dijkstra, state-graph, fuel-state
- close-one-lane-to-end-every-loop (S6, L3): "Remove One Directed Edge to Break All Cycles" · topics: graphs, depth-first-search, topological-sort · patterns: directed-cycle, cycle-extraction, in-degree-peeling
- peon-in-the-room-at-the-exact-minute (S6, L2): "Walk Ending at Node R at Time T" · topics: graphs, breadth-first-search · patterns: bfs-on-states, parity, odd-cycle
- shortest-courier-round-from-the-depot (S6, L2): "Shortest Cycle Through the Start Node" · topics: graphs, breadth-first-search · patterns: shortest-cycle, bfs-branch-labels, undirected-cycle
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Hall ki shart ko data structure se jaanchna
- Convex cost ko parallel edges me
- Greedy matching ka proof flow se
lesson: about 2,400 words of English and as many of Hinglish; 10 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: 2200+ par iska kaam
 2. concept: Hall + segment tree
 3. concept: Convex cost
 4. concept: Flow ko simulate karna
 5. example: Hal kiye udaharan (C++ aur Java)
 6. concept: Dry run: kadam-kadam (visual)
 7. note: C++ aur Java: kya alag hai
 8. misconception: Galat-fehmi: 'template yaad hai to sawaal ho jaayega'
 9. interview: Contest me kaise pehchaanein
10. summary: Saar aur revision card
C++ notes (Hinglish): SPFA/Dijkstra potentials.
Java notes (Hinglish): Potentials + flat arrays.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S13/matching-and-flow-hard/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

### S13 module 5: Hard counting and number theory (`s13-counting`)

#### `generating-functions`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S13 · generating-functions
stage: S13, CP 4: Candidate Master se Master (CF 2200-2500)
stage target: CF 2200-2500 (Candidate Master → Master)
module: s13-counting (module 5 of 6 in S13); curriculum title: Ginti aur number theory: hard
placement.module (English, use exactly): Hard counting and number theory
chapter: generating-functions (chapter 1 of 3 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Generating functions: soch aur ginti
position base: 0 (the lesson at position 0; its problems at 1-12, easiest first)
problems: 12 = L3 5 (hard) · L4 7 (hard)
problem positions by level: L3 at 1-5 · L4 at 6-12
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2200-2500 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): fft-and-ntt, advanced-counting
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- kth-call-in-tree (S5, L2): "Argument of the K-th Call in a Recursion" · topics: recursion · patterns: recursion-tree, leap-of-faith, call-count
- boss-chain-depths (S5, L2): "Depth of Every Employee Below Top Bosses" · topics: recursion, arrays · patterns: leap-of-faith, deep-recursion, memoization
- bead-necklace-count (S5, L2): "Count Red Beads in a Recursive String" · topics: recursion, divide-and-conquer · patterns: leap-of-faith, recursion-tree, halving, call-count
- theatre-show-jobs-no-chain-skips (S7, L3): "Jobs That Lie on Every Longest Chain" · topics: dynamic-programming, graphs, topological-sort · patterns: dag-longest-path, critical-path, sweep
- binding-volumes-never-thinner (S7, L3): "Count Splits into Blocks with Non-Decreasing Sums" · topics: dynamic-programming, prefix-sums, two-pointers · patterns: partition-dp, prefix-sum-dp, two-pointers, counting-dp
- bridge-walk-no-two-steep-legs (S7, L3): "Shortest Routes Without Two Steep Legs Together" · topics: dynamic-programming, graphs, shortest-paths · patterns: dag-dp, state-expansion, counting-paths, topological-order
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Ordinary aur exponential GF likhna
- Convolution, inverse aur power ka istemaal
- GF se closed form ya recurrence
lesson: about 2,400 words of English and as many of Hinglish; 10 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: 2200+ par iska kaam
 2. concept: OGF aur EGF
 3. concept: Product ka matlab
 4. concept: Coefficient nikaalna
 5. example: Hal kiye udaharan (C++ aur Java)
 6. concept: Dry run: kadam-kadam (visual)
 7. note: C++ aur Java: kya alag hai
 8. misconception: Galat-fehmi: 'template yaad hai to sawaal ho jaayega'
 9. interview: Contest me kaise pehchaanein
10. summary: Saar aur revision card
C++ notes (Hinglish): NTT mod 998244353.
Java notes (Hinglish): NTT long[] ke saath.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S13/generating-functions/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `mobius-and-sums-hard`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S13 · mobius-and-sums-hard
stage: S13, CP 4: Candidate Master se Master (CF 2200-2500)
stage target: CF 2200-2500 (Candidate Master → Master)
module: s13-counting (module 5 of 6 in S13); curriculum title: Ginti aur number theory: hard
placement.module (English, use exactly): Hard counting and number theory
chapter: mobius-and-sums-hard (chapter 2 of 3 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Mobius aur bade n ke sums
position base: 100 (the lesson at position 100; its problems at 101-111, easiest first)
problems: 11 = L3 4 (hard) · L4 7 (hard)
problem positions by level: L3 at 101-104 · L4 at 105-111
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2200-2500 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): mobius-and-multiplicative-functions
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- shortest-stretch-or-at-least-k (S4, L3): "Shortest Subarray With OR at Least K" · topics: bit-manipulation, two-pointers, sliding-window · patterns: per-bit-counts, shrinkable-window, monotone-or
- distinct-or-of-stretches (S4, L3): "Count Distinct OR Values of All Subarrays" · topics: bit-manipulation, arrays · patterns: ors-ending-here, monotone-bitwise-chain, dedupe-adjacent
- closest-xor-pair (S4, L2): "Smallest XOR of Any Pair" · topics: bit-manipulation, sorting · patterns: highest-differing-bit, sort-then-adjacent
- best-and-pair (S4, L2): "Largest Bitwise AND of Any Pair" · topics: bit-manipulation, greedy · patterns: greedy-from-top-bit, candidate-filtering
- set-bits-up-to-n (S4, L2): "Count All One Bits From 1 to N" · topics: bit-manipulation, math · patterns: count-per-bit, cycle-counting
- range-and-of-days (S4, L2): "Bitwise AND of All Numbers From L to R" · topics: bit-manipulation · patterns: common-binary-prefix, range-and
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- gcd wale sums ko todna
- Dirichlet prefix sums (n^(2/3))
- floor blocks ke andar floor
lesson: about 2,400 words of English and as many of Hinglish; 10 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: 2200+ par iska kaam
 2. concept: Sums ko ulatna
 3. concept: Dirichlet prefix sum
 4. concept: Do parameter wale floor blocks
 5. example: Hal kiye udaharan (C++ aur Java)
 6. concept: Dry run: kadam-kadam (visual)
 7. note: C++ aur Java: kya alag hai
 8. misconception: Galat-fehmi: 'template yaad hai to sawaal ho jaayega'
 9. interview: Contest me kaise pehchaanein
10. summary: Saar aur revision card
C++ notes (Hinglish): unordered_map ki jagah n/i index.
Java notes (Hinglish): Do arrays: chhota aur bada n/i.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S13/mobius-and-sums-hard/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

#### `linear-recurrences-and-expectation-hard`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S13 · linear-recurrences-and-expectation-hard
stage: S13, CP 4: Candidate Master se Master (CF 2200-2500)
stage target: CF 2200-2500 (Candidate Master → Master)
module: s13-counting (module 5 of 6 in S13); curriculum title: Ginti aur number theory: hard
placement.module (English, use exactly): Hard counting and number theory
chapter: linear-recurrences-and-expectation-hard (chapter 3 of 3 in this module)
chapter title in the curriculum (Hinglish; write your own English title): Recurrence, Gauss aur expectation: hard
position base: 200 (the lesson at position 200; its problems at 201-212, easiest first)
problems: 12 = L3 5 (hard) · L4 7 (hard)
problem positions by level: L3 at 201-205 · L4 at 206-212
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2200-2500 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): linear-algebra-for-cp, matrix-exponentiation
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- stretch-product-queries-mod (S4, L2): "Range Product Queries Modulo a Prime" · topics: modular-arithmetic, prefix-sums, math · patterns: prefix-products, modular-inverse, range-queries
- divisor-sum-from-factorization (S4, L2): "Count and Sum of Divisors from Prime Factors" · topics: modular-arithmetic, number-theory, math · patterns: modular-inverse, geometric-series-mod, fast-power
- repeated-squaring-steps (S4, L2): "Value After K Rounds of Squaring Modulo a Prime" · topics: modular-arithmetic, math · patterns: fast-power, fermat-exponent-reduction
- vegetable-truck-one-long-drive (S7, L3): "Cheapest Route with One Extra Long Jump Allowed" · topics: dynamic-programming, arrays · patterns: linear-dp, sliding-window-minimum, monotonic-queue, two-states
- harvester-rentals-with-idle-days (S7, L2): "Most Profit from Fixed Length Jobs with Gaps" · topics: dynamic-programming, arrays · patterns: linear-dp, take-or-skip, prefix-sums
- flooded-field-stone-hops (S7, L2): "Count Ways to Cross with Bounded Jumps" · topics: dynamic-programming, strings · patterns: linear-dp, count-ways, sliding-window-sum
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Berlekamp-Massey se recurrence
- n-va term tez nikaalna
- Band matrix par Gauss
- Stopping time aur martingale ki soch
lesson: about 2,400 words of English and as many of Hinglish; 10 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: 2200+ par iska kaam
 2. concept: Recurrence pakdo
 3. concept: Tez n-va term
 4. concept: Expectation ke hard sawaal
 5. example: Hal kiye udaharan (C++ aur Java)
 6. concept: Dry run: kadam-kadam (visual)
 7. note: C++ aur Java: kya alag hai
 8. misconception: Galat-fehmi: 'template yaad hai to sawaal ho jaayega'
 9. interview: Contest me kaise pehchaanein
10. summary: Saar aur revision card
C++ notes (Hinglish): mod int struct.
Java notes (Hinglish): long mod, haath se.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S13/linear-recurrences-and-expectation-hard/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```

### S13 module 6: Timed mixed sets 2200-2500 (`s13-mixed`)

#### `mixed-sets-2200-2500`

```text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S13 · mixed-sets-2200-2500
stage: S13, CP 4: Candidate Master se Master (CF 2200-2500)
stage target: CF 2200-2500 (Candidate Master → Master)
module: s13-mixed (module 6 of 6 in S13); curriculum title: Timed mixed sets 2200-2500
placement.module (English, use exactly): Timed mixed sets 2200-2500
chapter: mixed-sets-2200-2500 (chapter 1 of 1 in this module)
chapter title in the curriculum (Hinglish; write your own English title): 5 sets x 5 sawaal: topic chhupa
position base: 0 (the lesson at position 0; its problems at 1-25, easiest first)
problems: 25 = L3 8 (hard) · L4 17 (hard)
problem positions by level: L3 at 1-8 · L4 at 9-25
ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)
rating band (the problems' "rating" field): 2200-2600 (spread evenly; the lower levels in the lower half)
asked in interviews: none · ICPC: yes
prerequisites (chapter slugs): mixed-practice-blind-sets, greedy-with-proof-hard, state-reduction-dp, min-cut-modelling
related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):
- cricket-circle-merge-gap-cost (S7, L3): "Merge Adjacent Groups in a Circle at Least Cost" · topics: dynamic-programming · patterns: interval-dp, circular-interval, merge-cost
- wedding-table-exact-ribbons (S7, L3): "Best Exactly k Non-Crossing Pairs Around a Circle" · topics: dynamic-programming · patterns: interval-dp, non-crossing-pairs, count-in-state
- boat-nets-current-spoil-least (S7, L3): "Visit All Points with Least Waiting Loss" · topics: dynamic-programming · patterns: interval-dp, two-ended-state
- all-ferries-run-except-cancelled (S6, L2): "BFS Distances in the Complement of a Directed Graph" · topics: graphs, bfs · patterns: complement-graph, bfs-levels, unvisited-list
- one-way-boat-lines-fewest-boardings (S6, L2): "Fewest Boardings on One-Way Boat Lines" · topics: graphs, bfs · patterns: bfs-shortest-path, implicit-graph, visited-pruning
- cheapest-pass-within-ride-limit (S6, L2): "Smallest Maximum Edge Level Within K Rides" · topics: graphs, bfs, binary-search · patterns: binary-search-on-answer, bfs-shortest-path
objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):
- Bina tag ke technique pehchaanna
- 3 ghante me 5 sawaalon ka kram chunna
- Upsolve aur galti diary
lesson: about 2,400 words of English and as many of Hinglish; 10 sections; 3 worked examples (each a whole program in C++ and in Java); 5 quiz questions; dry-run slides: yes, at least 1
lesson sections in order (kind: curriculum heading; write each heading in English):
 1. why: Kyun: 2200+ par iska kaam
 2. concept: Set ka kram
 3. concept: Kab chhodna hai
 4. concept: Upsolve ka tareeka
 5. example: Hal kiye udaharan (C++ aur Java)
 6. concept: Dry run: kadam-kadam (visual)
 7. note: C++ aur Java: kya alag hai
 8. misconception: Galat-fehmi: 'template yaad hai to sawaal ho jaayega'
 9. interview: Contest me kaise pehchaanein
10. summary: Saar aur revision card
C++ notes (Hinglish): Notebook ke templates.
Java notes (Hinglish): Array pools aur tez I/O.
languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript
starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class
folder: content/launch/S13/mixed-sets-2200-2500/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
```
