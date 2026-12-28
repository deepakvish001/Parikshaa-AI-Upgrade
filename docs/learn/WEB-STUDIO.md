# Code Studio, part one: web problems (28 Dec 2026)

What was built from [CODE-STUDIO.md](CODE-STUDIO.md) sections 1, 2, 3.2, 4 and 6, and how it holds together.

## Content type and API

- **Content type** `web-problem` (`parikshaa.content/web-problem@1`): schema `docs/content/schema/web-problem.schema.json`, how to write one
  [../content/WEB-PROBLEM.md](../content/WEB-PROBLEM.md). Rules in `content-rules.ts` (`web`, `webVersions`, `webCheck`), gates in `content-gates.ts` (`web`:
  the reference passes every check, the starter and each wrong answer fail one, on the web judge), publishing in `content-publish.ts` (`web`).
- **As stored:** a `practice_problems` row, `question.kind = code`, `language = web`; `starters.web` is a `WebSetup` as JSON, each test's `input` a check
  as JSON. The reference reaches a learner only in the editorial, behind its lock; the wrong answers stay in `content_items`.
- **Submit** (`practice.ts`): the answer is `{files: {path: text}}` as JSON. The API puts the read-only files back (`submittedFiles`), then sends the judge
  every check; it stops only for time (`WEB_SUBMIT_STOP`). A hidden check comes back as its verdict alone. Run on the server is refused (422): the browser does it.
- **Drafts:** `GET` and `PUT /practice/:site/problems/:problem/draft`, table `learn_code_drafts` (migration 0124), one a learner and problem, the last save counts.
  In the learner's download, and gone when the account is erased. It takes any code problem's source, so the DSA workspace can use it later.
- **Switch:** `features.webStudio` in Learn settings, **off** until staff turn it on (console → Learn settings → Features). Row-level security holds it (the
  policy `practice_problems_web_switch`): while it is off no query in a learner's scope reads a web problem, so lists, search, home, progress and the page
  itself say nothing of one (404). The kept lists move with it at once: their stamp counts the rows the scope may read.
- **Counts:** a web problem is counted as `web` in `bySubject`, by its family, and in none of the public headline numbers ("N problems").
- **Import:** folders `W0`-`W3` of `content/launch`, each a track of its own (`web-w0` to `web-w3`, family `web` in `language-tracks.json`) with its chapters
  as modules, as ML's are. Every slug starts with `web-`: that is what puts a problem on the Web Problems page. Stage names `W0 W1 …` are taken by
  `content-import-vm.sh`. `gates: produce` needs no judge.

## The web judge

`packages/webjudge`, image `Dockerfile.webjudge`, service `webjudge` in `docker-compose.yml` (profile `webjudge`, off by default). It speaks the code
runner's protocol (`POST /run`, the same token) and takes the language `web` alone; `WebRoutedRunner` (`packages/runner/src/backend.ts`) sends it web
projects once `WEB_RUNNER_URL` is set. Real headless Chromium, so structure, behaviour, computed style, layout at several widths and hover are all judged.

**One submission:** one Chromium, a fresh browser context (own storage) for each check, killed at the end with every process of its uid. The learner's
files are served from memory at an origin that exists only there. `runWebCheck` (core, the same code as the Studio's Run) drives it with real mouse and key events.

**What a page cannot do**, and the test in `judge.test.ts` that holds it:

| The page tries to | What stops it |
|---|---|
| Read a hidden check | Checks stay in the judge's process, another uid's. Questions run in an isolated JavaScript world: the page sees no selector, call or stack of them |
| Fake a pass by patching `querySelector`, `getComputedStyle`, … | The isolated world has built-ins of its own; only the real document counts |
| Reach the network (fetch, image, socket, WebRTC, form, navigation) | A network namespace with no interface but a dead loopback; an internal Docker network; CSP; every request but the project's own refused; no name resolves |
| Reach the API or the code runner | The same namespace; the judge has an internal network of its own, with the API alone on it |
| Loop for ever, at load or on a click | Told by processor time burned while a question waits (2.5 s), browser killed, the next check starts a new one. A judge that is only slow gives no verdict: the learner is asked to try again |
| Stay alive | Process namespace and slot uid killed after each submission; no worker or service worker |
| Take the memory | 192 MB of JavaScript heap a page, 1 GB the container; a crash is that check's verdict |
| Read a file, open a page, hold it with `alert` | CSP and an unprivileged uid; opened pages are closed; dialogs are answered |

The kernel boundary is gVisor, as for the runner; Chromium's own sandbox is off because each run is refused the namespaces it needs. What stays true: a
learner may write a page that satisfies a check without solving the problem in spirit, so hidden checks use other data, widths and keyboard.

**Measured (28 Dec 2026):** a small project with 8 checks takes 2 to 3 s and at most 175 MB (PSS) without gVisor; under gVisor (`runsc` 20260727, busy 4-CPU
machine) about 8 s, 0.7 to 0.8 s a check. On a 2-CPU VM one browser at a time (`WEB_JUDGE_SLOTS=1`) is right.

**To turn it on, on staging:** Actions → *Staging admin*, from `main`, once the API is deployed. No shell on the machine is needed (`scripts/web-judge-vm.sh`):

1. `web-judge-status`: the setting, whether it is up, its self-test, and the memory, CPU and disk left. Changes nothing.
2. `web-judge-on` with the dry run ticked: whether there is room (1.5 GB of memory and 4 GB of disk free; else it refuses).
3. `web-judge-on` with it unticked: builds the image and starts it; the API restarts for some seconds. It fails unless the judge answers the API.
4. Learn settings → Features → Web problems (`webStudio`).

Back: turn the feature off, then `web-judge-off`. The setting is kept by later deploys. By hand, or on another machine: `sudo WEB_JUDGE=on ./scripts/setup-server.sh`.

**Beside the code runner on staging's 2 CPUs:** by their limits, the runner may take both CPUs and 4 GB, the web judge one CPU and 1 GB. Memory: 5 GB for
the two, and the API and the system beside them, so a machine with 8 GB holds them and one with 4 GB does not; `web-judge-status` says what this one has. CPU is
the tight part: one web submission is about 8 s of a whole CPU, and the runner's time limits are by the clock, so a slow C++ or Python program that is
submitted at the same moment gets less of the machine and can run over its limit. Fine for a review with a few people; for a class, a machine with 4 CPUs. Never
turn it on, or judge web problems, while a content import runs.

The container checks
its sandbox and judges one page at start, and does not serve if either fails.

**Not verified here:** building the image (this session cannot reach Debian's mirror; CI's `docker` job builds it), and the whole container under Docker with `runsc`.
The judge itself, with every sandbox layer but the container's own seccomp profile, was run under `runsc do`.

## Preview

Learner ka page ek iframe me chalta hai: `sandbox="allow-scripts"`, aur kuch nahi (`allow-same-origin` kabhi nahi). Uska origin kisi ka
nahi hota (`null`).

| Kya rokna hai | Kisse rukta hai |
|---|---|
| Hamari cookie, storage, page padhna | Sandbox: frame ka origin alag hai, har koshish `SecurityError` |
| Hamari API, ya bahar koi bhi network | Preview page ki apni policy: `connect-src 'none'`, picture sirf `data:`/`blob:`, `form-action`, `frame-src`, `worker-src` sab `'none'` |
| `/studio-preview.html` ko seedha kholkar kuch chalana | Header me bhi `sandbox allow-scripts`; frame ke bina wo page kuch leta hi nahi |
| Koi aur site use frame kare | `frame-ancestors 'self'` |
| Jhoothe message | Studio sirf us frame ki window se, us load ki random id ke saath, jaane-pehchaane roop me message leta hai (`frame.ts` `readMessage`) |
| Kabhi na rukne wala code | `guard.ts`: har loop aur har function ke shuru me ek call; ek hi kaam 1.5 s se zyada ghoome to error, line number ke saath. Isse bach jaye (jaise bahut bhaari regex) to browser page ko rokne tak Studio bhi ruk sakta hai, kyunki browser frame ko usi thread par chalate hain; alag domain par preview apne process me chalega |
| Page kahin aur chala gaya ya jawab nahi deta | 3 s jawab nahi to frame hata diya jaata hai, "Start again" |

Browser ka Run sirf learner ke liye hai. Ginti sirf Submit ki hai, jo server par judge hota hai.

**Sandbox jo cheez chheen leta hai, `shim.ts` wapas deta hai:** `localStorage` (sirf us load tak), form ka `submit` event (browser sandbox me
use bheejne se pehle hi rok deta hai), `alert`/`confirm`/`prompt` (console me likhe jaate hain), console aur error Studio tak. Page ki apni
files (`style.css`, `app.js`, `pic.svg`, `./module.js`) blob banti hain (`build.ts`); project ke doosre `.html` ka link preview me hi khulta hai.

**Farak jo rahega:** `:hover` script se nahi banta, isliye hover wala check sirf Submit par. `fetch("data.json")` preview me nahi chalta
(network band hai). `img[src="a.svg"]` jaisa CSS selector preview me nahi milta, kyunki wahan src blob hai; judge par milta hai.

### Alag domain (abhi nahi; owner ka DNS chahiye)

Naya domain isi web build ko serve kare (bas `/studio-preview.html` chahiye). Phir teen setting:

1. `STUDIO_PREVIEW_ORIGIN=https://preview.<domain>`: site wali API aur Vercel build par (`page-headers.ts`; practice page ka `frame-src`).
2. `VITE_STUDIO_PREVIEW_ORIGIN`: wahi, web build ke waqt (iframe ka address).
3. `STUDIO_SITE_ORIGIN=https://<site>`: preview wale domain ke headers par (`frame-ancestors`).

Khaali chhodne par sab isi site par chalta hai. Galat value (origin nahi) par server ka page aur build error dete hain, chup nahi rehte.
