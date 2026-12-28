#!/usr/bin/env node
// Writes packages/core/src/learn-catalog-default.ts (TP1, migration 0099)
// from the curriculum (docs/content/curriculum/dsa-cp.json): the built-in
// launch catalog Learn serves a site with no catalog rows, and the console's
// "use the launch courses" copies: hub `learn`, roadmap `dsa-cp` with four
// steps, the eight launch courses with a section per stage of their range,
// and the sheet `dsa-cp`. English and Hinglish only (no Devanagari); the
// courses' words are here, the stages' Hinglish is the curriculum's. Learn
// reads it through the API (TP1 L2a): it has no course list of its own.
//
//   node scripts/learn-launch-course.mjs

import { readFileSync, writeFileSync } from "node:fs";

/** Each stage's title in English; the Hinglish comes from the curriculum. */
const TITLES = {
  S0: "Getting started: from zero to your first program",
  S1: "Foundations 1: variables, input, decisions and loops",
  S2: "Foundations 2: functions, arrays, strings and a first taste of recursion",
  S3: "The language's power: complexity, STL and Collections, and a first contest",
  S4: "DSA 1: array techniques, hashing, binary search, bits and maths",
  S5: "DSA 2: recursion, backtracking, linked lists, stacks and queues, heaps and greedy",
  S6: "DSA 3: trees, BST, trie and graphs",
  S7: "Dynamic programming: from recursion to a table",
  S8: "Interview mastery: design rounds, patterns, OA and mocks (the job path)",
  S9: "CP 1: Pupil to Specialist (CF 1300-1600)",
  S10: "CP 2: Specialist to Expert (CF 1600-1900)",
  S11: "CP 3: Expert to Candidate Master (CF 1900-2200)",
  S12: "Contest craft and ICPC: team, notebook and regionals",
  S13: "CP 4: Candidate Master to Master (CF 2200-2500)",
};

/**
 * The launch courses (owner 1 Dec 2026; before TP1 web courses.ts COURSES), in the Courses page's order: [slug, group, codeLang,
 * from, to, English title, Hinglish title, English line, Hinglish line, tone, motif, label].
 */
const COURSES = [
  ["track-cpp", "track", "cpp", "S0", "S13", "C++, DSA and CP", "C++, DSA aur CP", "All 14 stages in C++: from your first program to interviews, contests and ICPC.", "Saare 14 stage C++ me: pehle program se interview, contest aur ICPC tak.", "pen", "grid", "C++ · DSA · CP"],
  ["track-java", "track", "java", "S0", "S13", "Java, DSA and CP", "Java, DSA aur CP", "All 14 stages in Java: from your first program to interviews, contests and ICPC.", "Saare 14 stage Java me: pehle program se interview, contest aur ICPC tak.", "pen", "dots", "Java · DSA · CP"],
  ["cpp", "lang", "cpp", "S0", "S3", "C++ from zero", "C++ shuru se", "From your first program to STL, complexity and a first contest, with C++ code only.", "Pehle program se STL, complexity aur pehle contest tak, sirf C++ code ke saath.", "coin", "grid", "C++"],
  ["java", "lang", "java", "S0", "S3", "Java from zero", "Java shuru se", "From your first program to Collections, complexity and a first contest, with Java code only.", "Pehle program se Collections, complexity aur pehle contest tak, sirf Java code ke saath.", "coin", "dots", "Java"],
  ["dsa-cpp", "dsa", "cpp", "S4", "S8", "DSA in C++", "DSA, C++ me", "Array techniques to trees, graphs, DP and interview rounds, in C++.", "Array techniques se trees, graphs, DP aur interview rounds tak, C++ me.", "teal", "grid", "DSA · C++"],
  ["dsa-java", "dsa", "java", "S4", "S8", "DSA in Java", "DSA, Java me", "Array techniques to trees, graphs, DP and interview rounds, in Java.", "Array techniques se trees, graphs, DP aur interview rounds tak, Java me.", "teal", "dots", "DSA · Java"],
  ["cp-cpp", "cp", "cpp", "S9", "S13", "CP in C++", "CP, C++ me", "Codeforces 1300 to 2500, contest craft and ICPC, in C++.", "Codeforces 1300 se 2500, contest craft aur ICPC, C++ me.", "ai", "grid", "CP · C++"],
  ["cp-java", "cp", "java", "S9", "S13", "CP in Java", "CP, Java me", "Codeforces 1300 to 2500, contest craft and ICPC, in Java.", "Codeforces 1300 se 2500, contest craft aur ICPC, Java me.", "ai", "dots", "CP · Java"],
];

/**
 * The language tracks and the SQL course (docs/content/LANGUAGE-TRACKS.md, curriculum/sql.json), each the whole of a track of its
 * own that is not staged: [slug, group, codeLang, track, English title, Hinglish title, English line, Hinglish line, tone, motif, label].
 * They come after the launch courses, and show once their problems are live.
 */
const TRACK_COURSES = [
  ["learn-c", "lang", "c", "learn-c", "Learn C by solving", "Sawaal hal karke C", "320 problems: the basics, pointers, memory by hand and interview questions, in C.", "320 sawaal: neev, pointers, haath se memory aur interview ke sawaal, C me.", "coin", "lines", "C"],
  ["learn-cpp", "lang", "cpp", "learn-cpp", "Learn C++ by solving", "Sawaal hal karke C++", "460 problems: the basics, classes, memory, templates and the whole STL.", "460 sawaal: neev, classes, memory, templates aur poora STL.", "coin", "dots", "C++ · STL"],
  ["learn-java", "lang", "java", "learn-java", "Learn Java by solving", "Sawaal hal karke Java", "470 problems: the basics, OOP, Collections, streams and threads.", "470 sawaal: neev, OOP, Collections, streams aur threads.", "coin", "waves", "Java · Collections"],
  ["learn-python", "lang", "python", "learn-python", "Learn Python by solving", "Sawaal hal karke Python", "420 problems: the basics, its data types, functions, classes and the standard library.", "420 sawaal: neev, data types, functions, classes aur standard library.", "coin", "grid", "Python"],
  ["learn-javascript", "lang", "javascript", "learn-javascript", "Learn JavaScript by solving", "Sawaal hal karke JavaScript", "450 problems: the basics, closures, prototypes, promises and interview design.", "450 sawaal: neev, closures, prototypes, promises aur interview design.", "coin", "lines", "JavaScript"],
  ["interview-patterns", "dsa", null, "plan-interview-patterns", "Coding interview patterns", "Coding interview patterns", "50 patterns, 931 problems: every way an interview asks each one.", "50 patterns, 931 sawaal: interview har pattern ko jitne tareeke se poochta hai.", "ai", "grid", "Patterns"],
  ["interview-classics", "dsa", null, "interview-classics", "Interview classics", "Interview classics", "298 problems interviews ask again and again, from Roman numerals to sliding puzzles.", "298 sawaal jo interview me baar baar aate hain, Roman numerals se sliding puzzle tak.", "teal", "lines", "Interview"],
  ["sql", "sql", null, "sql", "SQL, from zero to the top", "SQL, zero se top tak", "220 problems: from your first SELECT to window functions and recursion.", "220 sawaal: pehle SELECT se window functions aur recursion tak.", "teal", "waves", "SQL"],
  ["maths-for-cp", "maths", null, "maths-for-cp", "Maths for DSA and CP", "DSA aur CP ki maths", "640 problems: from digits and remainders to transforms and generating functions.", "640 sawaal: digits aur remainders se transforms aur generating functions tak.", "ai", "waves", "Maths"],
  ["learn-numpy", "data", "python", "learn-numpy", "NumPy by solving", "Sawaal hal karke NumPy", "50 problems: arrays, masks, broadcasting, sums along an axis and linear algebra.", "50 sawaal: arrays, masks, broadcasting, axis par sums aur linear algebra.", "teal", "grid", "NumPy"],
  ["learn-pandas", "data", "python", "learn-pandas", "Pandas by solving", "Sawaal hal karke pandas", "70 problems: tables, cleaning, groupby, merges, pivots and time series.", "70 sawaal: tables, cleaning, groupby, merges, pivots aur time series.", "teal", "dots", "Pandas"],
  ["concurrency", "systems", null, "concurrency", "Concurrency by solving", "Sawaal hal karke concurrency", "60 problems: threads, locks, queues, pools and async code in Java, C++ and Python.", "60 sawaal: Java, C++ aur Python me threads, locks, queues, pools aur async code.", "pen", "lines", "Threads"],
  ["learn-shell", "systems", null, "learn-shell", "Shell by solving", "Sawaal hal karke shell", "50 problems: commands, pipes, grep, sed, awk and scripts, in Bash.", "50 sawaal: commands, pipes, grep, sed, awk aur scripts, Bash me.", "pen", "dots", "Bash"],
];

/**
 * Machine Learning and AI (docs/learn/ML-AI-PLAN.md): one path of parts, each a course of a track of its own. The parts are the
 * tracks of docs/content/curriculum/language-tracks.json with `"family": "ml"`, in their order there, with their titles and code
 * language; only the lines are here, by slug: [English line, Hinglish line, tone, motif]. No line has a count: a part shows the
 * real one once its problems are live, and is not listed before.
 */
const ML_LINES = {
  "ml-m0": ["Arrays, shapes and speed: the tools every later part leans on.", "Arrays, shapes aur raftaar: aage ke har hisse ke auzaar.", "teal", "grid"],
  "ml-m1": ["Vectors, matrices, least squares, eigenvalues and SVD, each one built in code.", "Vectors, matrices, least squares, eigenvalues aur SVD, sab code me bana kar.", "ai", "grid"],
  "ml-m2": ["Derivatives, gradients and matrix calculus, up to gradient descent and Newton's method.", "Derivatives, gradients aur matrix calculus, gradient descent aur Newton ke tareeke tak.", "coin", "waves"],
  "ml-m3": ["Bayes, distributions, estimates, A/B tests, information and simulation.", "Bayes, distributions, estimates, A/B test, information aur simulation.", "pen", "dots"],
  "ml-m4": ["Clean it, split it, find the leaks, and measure a model honestly.", "Data saaf karo, baanto, leak pakdo, aur model ko imaandari se naapo.", "teal", "lines"],
  "ml-m5": ["Linear and logistic regression, SVM, kernels, naive Bayes and nearest neighbours.", "Linear aur logistic regression, SVM, kernels, naive Bayes aur nearest neighbours.", "pen", "lines"],
  "ml-m6": ["Decision trees, forests, boosting, clustering, PCA, recommenders and time series.", "Decision trees, forests, boosting, clustering, PCA, recommenders aur time series.", "teal", "dots"],
  "ml-m7": ["One neuron, then backprop by hand, then an autograd and a training loop of your own.", "Ek neuron, phir haath se backprop, phir apna autograd aur training loop.", "ai", "dots"],
  "ml-m8": ["Optimizers, learning rates, normalisation, and finding the bug in someone's training run.", "Optimizers, learning rates, normalisation, aur kisi ki training me bug dhoondhna.", "coin", "lines"],
  "ml-m9": ["Images as arrays, convolution, CNNs, detection, segmentation and vision transformers.", "Image ek array, convolution, CNN, detection, segmentation aur vision transformers.", "pen", "grid"],
  "ml-m10": ["Clean and count words, then embeddings, RNNs, tagging and judging text.", "Shabd saaf karo aur gino, phir embeddings, RNN, tagging aur text ki jaanch.", "coin", "dots"],
  "ml-m11": ["Tokenizers, attention, the transformer block, scaling laws and fine-tuning.", "Tokenizer, attention, transformer block, scaling laws aur fine-tuning.", "ai", "waves"],
  "ml-m12": ["KV cache, batching, quantisation, RAG, agents and system design in numbers.", "KV cache, batching, quantisation, RAG, agents aur numbers me system design.", "teal", "waves"],
  "ml-m13": ["VAEs, GANs, diffusion and flow matching, then bandits, policy gradients and planning.", "VAE, GAN, diffusion aur flow matching, phir bandits, policy gradients aur planning.", "coin", "grid"],
  "ml-m14": ["Races on unseen data, olympiad theory, papers turned into code, and interview mocks.", "Anjaan data par race, olympiad theory, paper se code, aur interview ke mocks.", "pen", "waves"],
};
const ML_COURSES = JSON.parse(readFileSync(new URL("../docs/content/curriculum/language-tracks.json", import.meta.url), "utf8"))
  .tracks.filter((t) => t.family === "ml")
  .map((t, i) => {
    const line = ML_LINES[t.slug];
    if (line === undefined) throw new Error(`No line for the ML part ${t.slug}: add one to scripts/learn-launch-course.mjs`);
    const [en, hg, tone, motif] = line;
    return [t.slug, "ml", t.language, t.slug, t.title, t.title_hg, en, hg, tone, motif, `ML · ${i + 1}`];
  });
TRACK_COURSES.push(...ML_COURSES);

/** A sheet's levels. */
const LEVELS = [
  { tier: 1, label: "Warm-up", difficulties: ["easy"] },
  { tier: 2, label: "Steady", difficulties: ["medium"] },
  { tier: 3, label: "Stretch", difficulties: ["hard"] },
];

/** The study plans (docs/content/STUDY-PLANS.md, curriculum/study-plans.json): a sheet each, filled from the plan's own track. */
const PLANS = JSON.parse(readFileSync(new URL("../docs/content/curriculum/study-plans.json", import.meta.url), "utf8")).plans;

/** What Aaj and the bare /course follow while a device has opened no course (the catalog's default course). */
const DEFAULT_COURSE = "track-cpp";

/** The roadmap's steps: [English title, Hinglish title, English line, Hinglish line, cards (course or sheet slugs)]. */
const STEPS = [
  ["Start with a language", "Ek bhasha se shuru karo", "C, C++, Java, Python or JavaScript from zero: programs, arrays, strings, and the language's own library.", "C, C++, Java, Python ya JavaScript shuru se: program, arrays, strings, aur bhasha ki apni library.", ["course:cpp", "course:java", "course:learn-c", "course:learn-cpp", "course:learn-java", "course:learn-python", "course:learn-javascript"]],
  ["Learn DSA", "DSA seekho", "Array techniques to graphs and DP, then interview rounds.", "Array techniques se graphs aur DP, phir interview rounds.", ["course:dsa-cpp", "course:dsa-java", "sheet:dsa-cp"]],
  ["Compete", "Contest karo", "Codeforces 1300 to 2500, contest craft and ICPC.", "Codeforces 1300 se 2500, contest craft aur ICPC.", ["course:cp-cpp", "course:cp-java"]],
  ["Everything in one", "Sab ek saath", "All 14 stages in one course, in C++ or in Java.", "Saare 14 stage ek course me, C++ ya Java me.", ["course:track-cpp", "course:track-java"]],
];

/**
 * The curriculum's chapters written in one code language (the catalog's `langOnly`): each is only in that
 * language's courses. "C++ for Java learners" (S9) is in CP in C++ and the C++ track; "Java for C++ learners" (S8)
 * in the Java ones.
 */
const LANG_ONLY = {
  "cpp-interview-deep-dive": "cpp",
  "java-interview-deep-dive": "java",
  "java-for-cpp-learners": "java",
  "cpp-for-java-learners": "cpp",
};

const BY = "built-in";

/** The built-in launch catalog, as rows (ids are stable: the seed writes them as they are). */
export function launchCatalog(curriculum) {
  const stages = curriculum.levels.map((level) => {
    const en = TITLES[level.id];
    if (en === undefined) throw new Error(`No English title for stage ${level.id}: add one to scripts/learn-launch-course.mjs`);
    return { id: level.id, en, hg: level.title };
  });
  const index = (id) => stages.findIndex((s) => s.id === id);
  for (const slug of Object.keys(LANG_ONLY)) {
    if (!curriculum.levels.some((l) => l.modules.some((m) => m.chapters.some((c) => c.slug === slug)))) throw new Error(`LANG_ONLY: ${slug} is not a chapter of ${curriculum.id}`);
  }
  const node = (n) => ({ id: n.id, kind: n.kind, parentId: null, slug: null, position: 0, textLanguage: "en", title: n.title, subtitle: "", body: "", translations: {}, meta: {}, source: null, ...n });
  const nodes = [];
  nodes.push(node({ id: "hub-learn", kind: "hub", slug: "learn", position: 0, title: "Courses", subtitle: "Pick a path: a language first, then DSA, then competitive programming.", translations: { "hi-Latn": { title: "Courses", subtitle: "Raasta chuno: pehle ek bhasha, phir DSA, phir competitive programming." } }, meta: { icon: null } }));
  nodes.push(node({ id: `roadmap-${curriculum.id}`, kind: "roadmap", parentId: "hub-learn", slug: curriculum.id, position: 0, title: "DSA and CP", subtitle: "From your first program to interviews, contests and ICPC.", translations: { "hi-Latn": { title: "DSA aur CP", subtitle: "Pehle program se interview, contest aur ICPC tak." } } }));
  const cards = [];
  STEPS.forEach(([en, hg, enSub, hgSub, targets], i) => {
    const id = `step-${curriculum.id}-${i + 1}`;
    nodes.push(node({ id, kind: "step", parentId: `roadmap-${curriculum.id}`, position: i, title: en, subtitle: enSub, translations: { "hi-Latn": { title: hg, subtitle: hgSub } }, meta: { optional: false, badge: null } }));
    targets.forEach((t, position) => {
      const [kind, slug] = t.split(":");
      cards.push({ stepId: id, position, targetId: `${kind}-${slug}`, widget: null });
    });
  });
  COURSES.forEach(([slug, group, codeLang, from, to, en, hg, enSub, hgSub, tone, motif, label], i) => {
    if (index(from) < 0 || index(to) < index(from)) throw new Error(`Course ${slug}: ${from}-${to} is not a range of ${curriculum.id}`);
    const id = `course-${slug}`;
    nodes.push(
      node({
        id,
        kind: "course",
        slug,
        position: i,
        title: en,
        subtitle: enSub,
        translations: { "hi-Latn": { title: hg, subtitle: hgSub } },
        meta: { group, codeLang, tone, motif, label, badge: null, stats: { minutes: null }, default: slug === DEFAULT_COURSE, pinnable: true, faq: [] },
        source: { type: "track", track: curriculum.id, from, to },
      }),
    );
    stages.slice(index(from), index(to) + 1).forEach((stage, position) => {
      nodes.push(node({ id: `${id}-${stage.id.toLowerCase()}`, kind: "section", parentId: id, position, title: stage.en, translations: { "hi-Latn": { title: stage.hg } }, source: { stage: stage.id } }));
    });
  });
  TRACK_COURSES.forEach(([slug, group, codeLang, track, en, hg, enSub, hgSub, tone, motif, label], i) => {
    nodes.push(
      node({
        id: `course-${slug}`,
        kind: "course",
        slug,
        position: COURSES.length + i,
        title: en,
        subtitle: enSub,
        translations: { "hi-Latn": { title: hg, subtitle: hgSub } },
        meta: { group, codeLang, tone, motif, label, badge: "new", stats: { minutes: null }, default: false, pinnable: true, faq: [] },
        source: { type: "track", track, from: null, to: null },
      }),
    );
  });
  nodes.push(
    node({
      id: `sheet-${curriculum.id}`,
      kind: "sheet",
      slug: curriculum.id,
      position: 0,
      title: "DSA and CP sheet",
      subtitle: "Every published lesson and problem of the course, module by module.",
      translations: { "hi-Latn": { title: "DSA aur CP sheet", subtitle: "Course ka har chhapa hua lesson aur sawaal, module dar module." } },
      meta: {
        group: "sheet",
        codeLang: null,
        tone: "teal",
        motif: "lines",
        label: "Sheet",
        badge: null,
        stats: { minutes: null },
        default: false,
        pinnable: true,
        faq: [],
        levels: LEVELS,
        opening: "list",
      },
      source: { type: "track", track: curriculum.id, from: null, to: null },
    }),
  );
  PLANS.forEach((p, i) => {
    nodes.push(
      node({
        id: `sheet-plan-${p.slug}`,
        kind: "sheet",
        slug: p.slug,
        position: 1 + i,
        title: p.title,
        subtitle: p.line,
        translations: { "hi-Latn": { title: p.title_hg, subtitle: p.line_hg } },
        meta: { group: p.group, codeLang: p.codeLang, tone: p.tone, motif: p.motif, label: p.label, badge: null, stats: { minutes: null }, default: false, pinnable: true, faq: [], levels: LEVELS, opening: "list" },
        source: { type: "track", track: `plan-${p.slug}`, from: null, to: null },
      }),
    );
  });
  // The sheet's sections are the stages; their sub-sections, the track's modules placed in each (served, not stored).
  stages.forEach((stage, position) => {
    nodes.push(node({ id: `sheet-${curriculum.id}-${stage.id.toLowerCase()}`, kind: "section", parentId: `sheet-${curriculum.id}`, position, title: stage.en, translations: { "hi-Latn": { title: stage.hg } }, source: { stage: stage.id } }));
  });
  return { template: `${curriculum.id}-launch`, nodes: nodes.map((n) => ({ ...n, published: true })), cards, langOnly: LANG_ONLY };
}

/** The TypeScript file's text for packages/core/src/learn-catalog-default.ts. */
export function launchCatalogSource(curriculum) {
  const catalog = launchCatalog(curriculum);
  const json = (v) => JSON.stringify(v);
  return `// Generated by scripts/learn-launch-course.mjs from docs/content/curriculum/${curriculum.id}.json. Do not edit by hand.
import type { CatalogCodeLang, CatalogNodeDraft, StaffCard } from "./learn-catalog.js";

/** A node of the built-in catalog: a draft with its stable id and position, published. */
export interface BuiltInNode extends CatalogNodeDraft {
  readonly id: string;
  readonly position: number;
  readonly published: boolean;
}

/** A catalog Learn serves a site with no catalog rows, and the console's seed copies. */
export interface BuiltInCatalog {
  readonly template: string;
  readonly nodes: readonly BuiltInNode[];
  readonly cards: readonly StaffCard[];
  /** Chapters written in one code language: only in that language's courses. */
  readonly langOnly: Readonly<Record<string, CatalogCodeLang>>;
}

/** Who the built-in rows say wrote them. */
export const BUILT_IN_BY = ${json(BY)};

/**
 * The launch catalog (${curriculum.id} v${curriculum.version}): hub \`learn\`, roadmap \`${curriculum.id}\` with ${STEPS.length} steps, ${COURSES.length} courses of it
 * (${COURSES.map((c) => c[0]).join(", ")}; default ${DEFAULT_COURSE}) with a section per stage, the sheet \`${curriculum.id}\` (a section per stage), and the courses of
 * tracks of their own: ${TRACK_COURSES.map((c) => c[0]).join(", ")}. Then the study plans, a sheet each (${PLANS.length}).
 */
export const LAUNCH_CATALOG: BuiltInCatalog = {
  template: ${json(catalog.template)},
  nodes: [
${catalog.nodes.map((n) => `    ${json(n)},`).join("\n")}
  ],
  cards: [
${catalog.cards.map((c) => `    ${json(c)},`).join("\n")}
  ],
  langOnly: ${json(catalog.langOnly)},
};

/**
 * The built-in courses' slugs and code languages, in order: what Learn's shell checks a \`?course=\` against before it
 * has read the site's catalog (web catalog-id.ts), small enough to load without the catalog itself.
 */
export const LAUNCH_COURSES: readonly { readonly slug: string; readonly codeLang: CatalogCodeLang | null }[] = [
${[...COURSES, ...TRACK_COURSES].map((c) => `  { slug: ${json(c[0])}, codeLang: ${json(c[2])} },`).join("\n")}
];
`;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const curriculum = JSON.parse(readFileSync(new URL("../docs/content/curriculum/dsa-cp.json", import.meta.url), "utf8"));
  const catalog = new URL("../packages/core/src/learn-catalog-default.ts", import.meta.url);
  writeFileSync(catalog, launchCatalogSource(curriculum));
  console.log(`Wrote ${catalog.pathname}`);
}
