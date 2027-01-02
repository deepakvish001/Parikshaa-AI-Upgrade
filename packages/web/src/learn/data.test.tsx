import { leaveForGoogle, reload } from "../practice/client.ts";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, render, renderHook, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "../api.ts";
import { LearnProvider, type LearnState } from "./context.tsx";
import { arrival, Failed, keepNext, safeNext, LearnDataProvider, learnKey, Loading, Offline, SignedOut, useContests, useHome, useLearnData, useLesson, useMe, useOnline, useProblem, useProblems, useSubmissions, useTrack, useTracks, waitingForNetwork } from "./data.tsx";
import { fakeApi, inTextLang, renderLearn } from "./fake-api.tsx";
import { chooseTextLang, TEXT_KEY, TEXT_MISSED } from "./text-lang.ts";
import { D, fill } from "./text.ts";

/**
 * Learn's data layer (K2-0) reads through the practice site's own client and
 * session, against a fake of the API that answers and records every request.
 */

const SITE = "demo";
const SESSION = `parikshaa.practice.${SITE}.session`;

type Answer = { status?: number; body: unknown };
type Handler = (url: URL) => Answer | Promise<Answer>;
let routes: Record<string, Handler>;
let calls: { method: string; path: string; auth: string | null }[];
/** Each request's query, in order (calls keeps the path alone). */
let queries: string[];

beforeEach(() => {
  localStorage.clear();
  window.history.replaceState(null, "", `/practice/${SITE}`);
  calls = [];
  queries = [];
  routes = {
    "GET /practice/demo/me": () => ({ body: { id: "l1", name: "Asha Rao", email: "asha@example.com", emailVerified: true } }),
    "GET /practice/demo/home": () => ({ body: { name: "Asha Rao" } }),
    "GET /practice/demo/contests": () => ({ body: { contests: [{ slug: "weekly-13", title: "Weekly Round 13" }] } }),
    "GET /practice/demo/problems/two-sum/submissions": () => ({ body: { submissions: [{ id: "s1", status: "wrong_answer" }] } }),
  };
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: string, init: RequestInit = {}) => {
      const url = new URL(input, "http://localhost");
      const path = decodeURIComponent(url.pathname.replace(/^\/api/, ""));
      const method = init.method ?? "GET";
      const headers = (init.headers ?? {}) as Record<string, string>;
      calls.push({ method, path, auth: headers["authorization"] ?? null });
      queries.push(url.search);
      const handler = routes[`${method} ${path}`];
      const { status = 200, body } = handler === undefined ? { status: 404, body: { error: "not_found" } } : await handler(url);
      return new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
    }),
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
});

const learn: LearnState = {
  site: SITE,
  lang: "en",
  t: (tri) => tri[0],
  theme: "dark",
  setTheme: () => undefined,
  href: (id) => `/practice/${SITE}/${id}`,
  go: () => undefined,
  openSahayak: () => undefined,
  setHere: () => undefined,
  notify: () => undefined,
};

function wrapper(state: LearnState = learn) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>
      <LearnProvider value={state}>
        <LearnDataProvider site={SITE}>{children}</LearnDataProvider>
      </LearnProvider>
    </QueryClientProvider>
  );
}

const signIn = (token = "pl_good") => localStorage.setItem(SESSION, token);

describe("the session", () => {
  it("is the practice site's: the same key on this device, sent as a bearer token", async () => {
    signIn();
    const { result } = renderHook(() => ({ data: useLearnData(), me: useMe() }), { wrapper: wrapper() });
    expect(result.current.data.signedIn).toBe(true);
    expect(result.current.data.token).toBe("pl_good");
    await waitFor(() => expect(result.current.me.data?.name).toBe("Asha Rao"));
    expect(calls).toEqual([{ method: "GET", path: "/practice/demo/me", auth: "Bearer pl_good" }]);
  });

  it("asks nothing that needs a session while signed out", async () => {
    const { result } = renderHook(() => ({ data: useLearnData(), me: useMe(), home: useHome() }), { wrapper: wrapper() });
    expect(result.current.data.signedIn).toBe(false);
    expect(result.current.me.fetchStatus).toBe("idle");
    expect(result.current.home.fetchStatus).toBe("idle");
    await act(async () => undefined);
    expect(calls).toEqual([]);
  });

  it("is forgotten, here and on the device, when the server no longer knows it", async () => {
    signIn("pl_old");
    routes["GET /practice/demo/me"] = () => ({ status: 401, body: { error: "unauthorized" } });
    const { result } = renderHook(() => ({ data: useLearnData(), me: useMe() }), { wrapper: wrapper() });
    await waitFor(() => expect(result.current.data.signedIn).toBe(false));
    expect(localStorage.getItem(SESSION)).toBeNull();
  });

  it("is forgotten when any read is refused for it (401), not for other refusals", async () => {
    signIn();
    routes["GET /practice/demo/home"] = () => ({ status: 403, body: { error: "forbidden" } });
    const kept = renderHook(() => ({ data: useLearnData(), home: useHome() }), { wrapper: wrapper() });
    await waitFor(() => expect(kept.result.current.home.isError).toBe(true));
    expect(kept.result.current.data.signedIn).toBe(true);
    kept.unmount();

    routes["GET /practice/demo/home"] = () => ({ status: 401, body: { error: "unauthorized" } });
    const ended = renderHook(() => ({ data: useLearnData(), home: useHome() }), { wrapper: wrapper() });
    await waitFor(() => expect(ended.result.current.data.signedIn).toBe(false));
    expect(localStorage.getItem(SESSION)).toBeNull();
  });

  it("comes back from Google sign-in in the address's fragment: kept, and taken out of the address", () => {
    leaveForGoogle(SITE);
    window.history.replaceState(null, "", `/practice/${SITE}/aaj?learn_v2=1#session=pl_google`);
    expect(arrival(SITE).session).toBe("pl_google");
    expect(localStorage.getItem(SESSION)).toBe("pl_google");
    expect(window.location.hash).toBe("");
    expect(window.location.search).toBe("?learn_v2=1");
    expect(arrival(SITE).session).toBeNull();
  });

  it("leaves a session this browser did not ask for: a link's own, one come too late, and a second from one sign-in", () => {
    localStorage.setItem(SESSION, "pl_mine");
    const link = () => (window.history.replaceState(null, "", `/practice/${SITE}#session=pl_theirs`), arrival(SITE));
    expect(link()).toMatchObject({ session: null, signinError: "not_started" });
    expect(window.location.hash).toBe("");
    localStorage.setItem(`parikshaa.practice.${SITE}.left`, String(Date.now() - 16 * 60_000));
    expect(link().session).toBeNull();
    expect(localStorage.getItem(SESSION)).toBe("pl_mine");
    leaveForGoogle(SITE);
    expect(link().session).toBe("pl_theirs");
    expect(link().session).toBeNull();
  });

  it("takes a confirmation link, a failed Google sign-in and a coupon out of the address, and keeps the coupon", () => {
    window.history.replaceState(null, "", `/practice/${SITE}?verify=l1.abc&signin_error=sign_in_failed&ref=asha10&learn_v2=1`);
    expect(arrival(SITE)).toEqual({ session: null, verify: "l1.abc", signinError: "sign_in_failed", next: null });
    expect(window.location.search).toBe("?learn_v2=1");
    expect(localStorage.getItem(`parikshaa.ref.${SITE}`)).toBe("ASHA10");
  });

  it("comes back from Google to the screen it set out from, only a screen of this site", () => {
    leaveForGoogle(SITE);
    keepNext(SITE, "plan");
    window.history.replaceState(null, "", `/practice/${SITE}#session=pl_google`);
    expect(arrival(SITE).next).toBe("plan");
    leaveForGoogle(SITE);
    keepNext(SITE, "//evil.example/plan");
    window.history.replaceState(null, "", `/practice/${SITE}#session=pl_google`);
    expect(arrival(SITE).next).toBeNull();
  });

  it("lets a return address name only a screen of this site", () => {
    for (const ok of ["aaj", "plan", "onboarding", "problems/two-sum", "lessons/stack-lifo", "courses", "course", "course/cpp"]) expect(safeNext(ok)).toBe(ok);
    for (const bad of [null, "", "/plan", "//evil.example", "https://evil.example", "plan?x=1", "nope", "problems/../admin", "problems/a/b", "javascript:alert(1)", "signin", "Plan"]) {
      expect(safeNext(bad)).toBeNull();
    }
  });

  it("lets a lesson keep its sheet and course, and a problem its course, and nothing else in the query", () => {
    for (const ok of ["lessons/hello?track=dsa-cp&course=cpp", "lessons/hello?course=java", "lessons/hello?track=dsa-cp", "problems/two-sum?course=dsa-java"]) expect(safeNext(ok)).toBe(ok);
    for (const bad of [
      "problems/two-sum?track=dsa-cp",
      "lessons/hello?course=cpp&course=java",
      "lessons/hello?next=//evil.example",
      "lessons/hello?course=cpp&x=1",
      "lessons/hello?course=CPP",
      "lessons/hello?course=",
      "course/cpp?course=cpp",
      "courses?course=cpp",
      "lessons/hello?course=cpp#x",
    ]) {
      expect(safeNext(bad), bad).toBeNull();
    }
  });

  it("keys every read by the site and the session, so one learner's data never shows for another", () => {
    expect(learnKey(SITE, "home", "pl_a")).toEqual(["practice", "demo", "home", "pl_a"]);
    expect(learnKey(SITE, "home", "pl_a")).not.toEqual(learnKey(SITE, "home", "pl_b"));
  });
});

describe("the hooks", () => {
  it("read an open endpoint signed out, and with the session when there is one", async () => {
    const open = renderHook(() => useContests(), { wrapper: wrapper() });
    await waitFor(() => expect(open.result.current.data?.[0]?.title).toBe("Weekly Round 13"));
    expect(calls.at(-1)).toEqual({ method: "GET", path: "/practice/demo/contests", auth: null });
    open.unmount();
    signIn();
    const mine = renderHook(() => useContests(), { wrapper: wrapper() });
    await waitFor(() => expect(mine.result.current.isSuccess).toBe(true));
    expect(calls.at(-1)?.auth).toBe("Bearer pl_good");
  });

  it("read a problem's submissions only for a problem", async () => {
    signIn();
    const none = renderHook(() => useSubmissions(null), { wrapper: wrapper() });
    await act(async () => undefined);
    expect(none.result.current.fetchStatus).toBe("idle");
    expect(calls).toEqual([]);
    const some = renderHook(() => useSubmissions("two-sum"), { wrapper: wrapper() });
    await waitFor(() => expect(some.result.current.data?.[0]?.status).toBe("wrong_answer"));
  });

  it("follow the browser online and offline", () => {
    const { result } = renderHook(() => useOnline());
    expect(result.current).toBe(true);
    act(() => void window.dispatchEvent(new Event("offline")));
    expect(result.current).toBe(false);
    act(() => void window.dispatchEvent(new Event("online")));
    expect(result.current).toBe(true);
  });

  it("tell a query paused for the network from one loading", () => {
    expect(waitingForNetwork({ isPending: true, fetchStatus: "paused" })).toBe(true);
    expect(waitingForNetwork({ isPending: true, fetchStatus: "fetching" })).toBe(false);
    expect(waitingForNetwork({ isPending: false, fetchStatus: "paused" })).toBe(false);
  });
});

describe("the states", () => {
  async function violations(container: Element): Promise<string[]> {
    const result = await axe.run(container, {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
      rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
      resultTypes: ["violations"],
    });
    return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
  }

  it("say loading in words, fail with a reference and a retry, wait offline, and send a signed-out learner to sign in", async () => {
    const retry = vi.fn();
    const { container } = render(
      <main>
        <Loading />
        <Failed error={new ApiError(500, "server_error")} onRetry={retry} />
        <Offline />
        <Offline waiting />
        <SignedOut />
      </main>,
      { wrapper: wrapper() },
    );
    expect(screen.getAllByRole("status")[0]).toHaveTextContent(D.loading[0]);
    const failed = screen.getByRole("alert");
    expect(failed).toHaveTextContent(D.failedTitle[0]);
    expect(failed).toHaveTextContent("server_error · 500");
    await userEvent.click(screen.getByRole("button", { name: D.retry[0] }));
    expect(retry).toHaveBeenCalledOnce();
    expect(screen.getByText(D.offlineBody[0])).toBeInTheDocument();
    expect(screen.getByText(D.offlineWait[0])).toBeInTheDocument();
    // Learn's own sign-in, which comes back to this screen.
    expect(screen.getByRole("link", { name: D.signIn[0] })).toHaveAttribute("href", "/practice/demo/signin");
    expect(await violations(container)).toEqual([]);
  });

  it("say a closed or missing site plainly, without a retry, and keep the usual failure for one missing thing (owner, staging)", async () => {
    // The site's own address is not found: closed, or never there.
    const missing = render(<Failed error={new ApiError(404, "not_found")} onRetry={vi.fn()} />, { wrapper: wrapper() });
    expect(await screen.findByRole("heading", { name: D.siteMissingTitle[0] })).toBeInTheDocument();
    expect(screen.getByText(D.siteMissingBody[0])).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: D.retry[0] })).not.toBeInTheDocument();
    expect(screen.queryByText(/not_found · 404/)).not.toBeInTheDocument();
    expect(await violations(missing.container)).toEqual([]);
    missing.unmount();
    // The site is there: a missing problem is the usual failure, with its reference.
    routes["GET /practice/demo"] = () => ({ body: { slug: "demo", title: "Demo", welcome: "" } });
    render(<Failed error={new ApiError(404, "not_found")} onRetry={vi.fn()} />, { wrapper: wrapper() });
    await waitFor(() => expect(calls.filter((c) => c.path === "/practice/demo")).toHaveLength(2));
    expect(await screen.findByText("Reference: not_found · 404")).toBeInTheDocument();
    expect(screen.queryByText(D.siteMissingTitle[0])).not.toBeInTheDocument();
    // Any other failure never asks.
    calls.length = 0;
    render(<Failed error={new ApiError(500, "server_error")} onRetry={vi.fn()} />, { wrapper: wrapper() });
    expect(calls.filter((c) => c.path === "/practice/demo")).toHaveLength(0);
  });

  it("fill a text's places", () => {
    expect(fill("{n} kaam baaki, {m} min", { n: 3, m: 45 })).toBe("3 kaam baaki, 45 min");
    expect(fill("{n} and {gone}", { n: 1 })).toBe("1 and {gone}");
  });
});

describe("content in the reading language (tracker row 142q, H5)", () => {
  const LESSON = { slug: "stack-lifo", title: "Stack: the LIFO idea", body: "Last in, first out.", videoUrl: null, estMinutes: 10, done: false, locked: false, quiz: [] };
  const HG = { title: "Stack: LIFO ka idea", body: "Jo last me aaya, wo pehle jaata hai." };
  let release: (() => void) | null;
  beforeEach(() => {
    release = null;
    routes["GET /practice/demo/lessons/stack-lifo"] = (url) => ({ body: inTextLang(url, LESSON, HG) });
    routes["GET /practice/demo/lessons/two-pointers"] = (url) => ({ body: inTextLang(url, { ...LESSON, slug: "two-pointers", title: "Two pointers" }) });
    routes["GET /practice/demo/problems"] = () => ({ body: { problems: [] } });
    routes["GET /practice/demo/problems/two-sum"] = (url) => ({ body: inTextLang(url, { slug: "two-sum", title: "Two sum" }) });
    routes["GET /practice/demo/tracks"] = () => ({ body: { tracks: [] } });
    routes["GET /practice/demo/tracks/dsa"] = (url) => ({ body: inTextLang(url, { slug: "dsa", title: "DSA", description: "", items: 0, done: 0, modules: [] }) });
  });
  afterEach(() => {
    chooseTextLang("en");
    localStorage.removeItem(TEXT_KEY);
  });

  it("asks every content read in English until the learner picks, so each answer says which languages it has; a problem and a lesson with their markers (embeds=1)", async () => {
    const { result } = renderHook(() => ({ lesson: useLesson("stack-lifo"), problem: useProblem("two-sum"), problems: useProblems(), tracks: useTracks(), track: useTrack("dsa") }), { wrapper: wrapper() });
    await waitFor(() => expect(result.current.track.isSuccess && result.current.lesson.isSuccess && result.current.problem.isSuccess).toBe(true));
    expect(calls.map((c, i) => `${c.path}${queries[i]!}`).sort()).toEqual(
      [
        "/practice/demo/lessons/stack-lifo?textLang=en&embeds=1",
        "/practice/demo/problems?textLang=en",
        "/practice/demo/problems/two-sum?textLang=en&embeds=1",
        "/practice/demo/tracks?textLang=en",
        "/practice/demo/tracks/dsa?textLang=en",
      ].sort(),
    );
    expect(result.current.lesson.data).toMatchObject({ title: "Stack: the LIFO idea", textLanguage: "en", textLanguages: ["en", "hi-Latn"] });
    expect(result.current.problem.data).toMatchObject({ textLanguage: "en", textLanguages: ["en"] });
  });

  it("reads the learner's choice from the device, and keys each language apart", async () => {
    localStorage.setItem(TEXT_KEY, "hi-Latn");
    const { result } = renderHook(() => useLesson("stack-lifo"), { wrapper: wrapper() });
    await waitFor(() => expect(result.current.data?.title).toBe(HG.title));
    expect(queries).toEqual(["?textLang=hi-Latn&embeds=1"]);
    expect(learnKey(SITE, "lesson", "stack-lifo", "hi-Latn", null)).toEqual(["practice", SITE, "lesson", "stack-lifo", "hi-Latn", null]);
  });

  it("keeps the page on show while a switch fetches the other language, then shows it (no skeleton)", async () => {
    const { result } = renderHook(() => useLesson("stack-lifo"), { wrapper: wrapper() });
    await waitFor(() => expect(result.current.data?.title).toBe(LESSON.title));
    const answer = routes["GET /practice/demo/lessons/stack-lifo"]!;
    // The fake answers at once; the test holds the answer back to look at the page in between.
    routes["GET /practice/demo/lessons/stack-lifo"] = (url) => new Promise<Answer>((resolve) => (release = () => resolve(answer(url))));
    act(() => chooseTextLang("hi-Latn"));
    await waitFor(() => expect(queries.at(-1)).toBe("?textLang=hi-Latn&embeds=1"));
    expect(result.current.isPending).toBe(false);
    expect(result.current.isPlaceholderData).toBe(true);
    expect(result.current.data?.title).toBe(LESSON.title);
    await act(async () => release?.());
    await waitFor(() => expect(result.current.data?.title).toBe(HG.title));
    expect(result.current.isPlaceholderData).toBe(false);
    expect(localStorage.getItem(TEXT_KEY)).toBe("hi-Latn");
  });

  it("keeps the copy on show when a switch's read fails, goes back to its language and says so", async () => {
    const notify = vi.fn();
    // What the page had to show on every render: never nothing, never a failure, once the lesson is on show.
    const seen: (string | undefined)[] = [];
    const { result } = renderHook(
      () => {
        const lesson = useLesson("stack-lifo");
        seen.push(lesson.isError ? "failed" : lesson.data?.title);
        return lesson;
      },
      { wrapper: wrapper({ ...learn, notify }) },
    );
    await waitFor(() => expect(result.current.data?.title).toBe(LESSON.title));
    const answer = routes["GET /practice/demo/lessons/stack-lifo"]!;
    routes["GET /practice/demo/lessons/stack-lifo"] = (url) => (url.searchParams.get("textLang") === "hi-Latn" ? { status: 500, body: { error: "internal" } } : answer(url));
    const from = seen.length;
    act(() => chooseTextLang("hi-Latn"));
    await waitFor(() => expect(localStorage.getItem(TEXT_KEY)).toBe("en"));
    expect(queries).toEqual(["?textLang=en&embeds=1", "?textLang=hi-Latn&embeds=1"]);
    expect(notify).toHaveBeenCalledTimes(1);
    expect(notify).toHaveBeenCalledWith({ tone: "error", text: TEXT_MISSED["hi-Latn"][0] });
    expect(new Set(seen.slice(from))).toEqual(new Set([LESSON.title]));
    expect(result.current).toMatchObject({ isSuccess: true, isPlaceholderData: false, data: { title: LESSON.title, textLanguage: "en" } });
    // Tried again, it reads Hinglish again, keeping English on show meanwhile.
    routes["GET /practice/demo/lessons/stack-lifo"] = answer;
    act(() => chooseTextLang("hi-Latn"));
    await waitFor(() => expect(result.current.data?.title).toBe(HG.title));
    expect(new Set(seen.slice(from))).toEqual(new Set([LESSON.title, HG.title]));
    expect(notify).toHaveBeenCalledTimes(1);
  });

  it("fails a first read in the chosen language as before (no copy to keep), and keeps the choice", async () => {
    localStorage.setItem(TEXT_KEY, "hi-Latn");
    const notify = vi.fn();
    routes["GET /practice/demo/lessons/stack-lifo"] = () => Promise.reject(new TypeError("Failed to fetch"));
    const { result } = renderHook(() => useLesson("stack-lifo"), { wrapper: wrapper({ ...learn, notify }) });
    await waitFor(() => expect(result.current.isError).toBe(true));
    expect(result.current.data).toBeUndefined();
    expect(localStorage.getItem(TEXT_KEY)).toBe("hi-Latn");
    expect(notify).not.toHaveBeenCalled();
  });

  it("switches back to a language read a moment ago from its copy, without reading it again", async () => {
    const { result } = renderHook(() => useProblem("two-sum"), { wrapper: wrapper() });
    await waitFor(() => expect(result.current.data?.textLanguage).toBe("en"));
    routes["GET /practice/demo/problems/two-sum"] = (url) => ({ body: inTextLang(url, { slug: "two-sum", title: "Two sum" }, { title: "Do ka jod" }) });
    for (const [lang, title] of [["hi-Latn", "Do ka jod"], ["en", "Two sum"], ["hi-Latn", "Do ka jod"], ["en", "Two sum"]] as const) {
      act(() => chooseTextLang(lang));
      await waitFor(() => expect(result.current.data?.title).toBe(title));
      expect(result.current.isPlaceholderData).toBe(false);
    }
    expect(queries).toEqual(["?textLang=en&embeds=1", "?textLang=hi-Latn&embeds=1"]);
  });

  it("never shows one lesson's text for another while it loads", async () => {
    const { result, rerender } = renderHook(({ slug }) => useLesson(slug), { wrapper: wrapper(), initialProps: { slug: "stack-lifo" } });
    await waitFor(() => expect(result.current.data?.title).toBe(LESSON.title));
    routes["GET /practice/demo/lessons/two-pointers"] = () => new Promise<Answer>(() => undefined);
    rerender({ slug: "two-pointers" });
    await waitFor(() => expect(result.current.isPending).toBe(true));
    expect(result.current.data).toBeUndefined();
  });
});

describe("a server that answers 403 in a page of its own (an edge that is asked too much)", () => {
  it.each(["/sheet", "/sheet/dsa", "/aptitude", "/aptitude/percentages", "/roadmap", "/practice", "/plan"])("%s ends in words and Try again, never in a wait without end", async (path) => {
    fakeApi();
    localStorage.setItem(SESSION, "pl_good");
    vi.stubGlobal("fetch", vi.fn(async () => new Response("<!doctype html><title>403: Forbidden</title>", { status: 403, headers: { "content-type": "text/html" } })));
    window.history.replaceState(null, "", `/practice/${SITE}${path}`);
    renderLearn();
    expect(await screen.findByRole("button", { name: "Try again" }, { timeout: 5000 })).toBeInTheDocument();
    expect(screen.queryByText(/a slow connection takes a few seconds/)).toBeNull();
  });

  it("offers Reload, not Try again, when the host wants to check the browser first: only a page load passes that", async () => {
    fakeApi();
    localStorage.setItem(SESSION, "pl_good");
    vi.stubGlobal("fetch", vi.fn(async () => new Response("<!doctype html><title>Checking</title>", { status: 403, headers: { "content-type": "text/html", "x-vercel-mitigated": "challenge" } })));
    window.history.replaceState(null, "", `/practice/${SITE}/sheet/dsa`);
    renderLearn();
    expect(await screen.findByRole("heading", { name: D.checkTitle[0] }, { timeout: 5000 })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Reload" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Try again" })).toBeNull();
  });
});

describe("leaving the device", () => {
  const url = (path: string, who: string) => ({ url: `http://localhost/api/practice/demo${path}?who=${who}` });

  it("signing out takes the learner's code, and the pages kept for a day offline, and leaves what is everyone's", async () => {
    const gone = ["practice.demo.draft.two-sum", "practice.demo.web.navbar", "practice.demo.web.navbar.saved", "practice.demo.queue", "contest.a1.code.A", "contest.demo.weekly.code-round", "learn.search.recent"];
    const stays = ["practice.other.draft.two-sum", "contest.workspace-seen", "learn.theme"];
    for (const key of [...gone, ...stays]) localStorage.setItem(`parikshaa.${key}`, "1");
    const day = [url("/me", "ab12"), url("/tracks", "anyone"), url("/plan", "ab12")];
    const cache = { keys: async () => [...day], delete: async (kept: { url: string }) => void day.splice(day.indexOf(kept), 1) };
    vi.stubGlobal("caches", { keys: async () => ["parikshaa-shell-v1", "parikshaa-day-v1"], open: async (name: string) => (name === "parikshaa-day-v1" ? cache : Promise.reject(new Error(name))) });
    localStorage.setItem(SESSION, "pl_good");
    const { result } = renderHook(() => useLearnData(), { wrapper: wrapper() });
    await act(() => result.current.signOut());
    expect(result.current.signedIn).toBe(false);
    expect(gone.filter((key) => localStorage.getItem(`parikshaa.${key}`) !== null)).toEqual([]);
    expect(stays.filter((key) => localStorage.getItem(`parikshaa.${key}`) === null)).toEqual([]);
    await waitFor(() => expect(day).toEqual([url("/tracks", "anyone")]));
  });

  it("begins the page again when the learner signs out, or someone else in, in another tab", () => {
    const now = vi.spyOn(reload, "now").mockImplementation(() => undefined);
    const said = (key: string, newValue: string | null) => act(() => void window.dispatchEvent(new StorageEvent("storage", { key, newValue })));
    localStorage.setItem(SESSION, "pl_good");
    const { unmount } = renderHook(() => useLearnData(), { wrapper: wrapper() });
    said("parikshaa.practice.other.session", null);
    said(SESSION, "pl_good");
    expect(now).not.toHaveBeenCalled();
    said(SESSION, null);
    said(SESSION, "pl_ravi");
    expect(now).toHaveBeenCalledTimes(2);
    unmount();
    // A visitor's page goes on as it is.
    localStorage.removeItem(SESSION);
    renderHook(() => useLearnData(), { wrapper: wrapper() });
    said(SESSION, "pl_ravi");
    expect(now).toHaveBeenCalledTimes(2);
    now.mockRestore();
  });
});
