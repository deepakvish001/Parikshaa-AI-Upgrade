/*
 * The practice site's service worker (Prep blueprint §17, A1). Registered by
 * a practice site, scoped to /practice/<site>/; an exam never registers it.
 *
 * - The app shell (the page and its hashed scripts) is kept, so the site opens
 *   without a network.
 * - A learner's day — who they are, the dashboard, the plan — and what they
 *   read — tracks, lessons, the problems they opened — is fetched from
 *   the network when there is one, and kept; offline, the kept copy answers.
 *   Kept copies are filed under a hash of the learner's session, so one
 *   learner's day is never shown to another on a shared phone.
 * - The daily reminder arrives as a push and is shown as a notification; a tap
 *   opens the page it names, on this site only.
 */

const VERSION = "v1";
const SHELL = `parikshaa-shell-${VERSION}`;
const DAY = `parikshaa-day-${VERSION}`;
/**
 * The learner's day, as the site reads it — the site, me, home, the plan —
 * and what they read offline: the tracks, the lessons, the problem list and
 * each problem opened (plan row 42), and the dry runs drawn in them (P25a).
 */
const KEPT =
  /^\/api\/practice\/[a-z0-9][a-z0-9-]*(?:\/(?:me|home|plan|focus|revise|tracks(?:\/[a-z0-9-]+)?|lessons\/[a-z0-9-]+(?:\/visuals\/[a-z0-9-]+)?|problems(?:\/[a-z0-9-]+(?:\/visuals\/[a-z0-9-]+)?)?))?$/;
/**
 * Learn asks for content in a reading language (tracker row 142q): each language is kept as its own copy. A problem
 * and a lesson come with their dry-run and picture markers kept (`&embeds=1`, P25a), a copy of their own as well.
 */
const READING = /^\?textLang=(?:en|hi-Latn)(?:&embeds=1)?$/;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(SHELL)
      .then((cache) => fetch(new Request(self.registration.scope, { headers: { accept: "text/html" } })).then((page) => (page.ok ? cache.put("shell", page) : undefined)))
      .catch(() => undefined)
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) => Promise.all(names.filter((n) => n.startsWith("parikshaa-") && n !== SHELL && n !== DAY).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  );
});

async function who(request) {
  const auth = request.headers.get("authorization") ?? "";
  if (auth === "") return "anyone";
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(auth));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

/** A kept copy says that it is one: what it tells of the time is old (web/src/practice/client.ts `runClock`). */
function asKept(response) {
  const headers = new Headers(response.headers);
  headers.set("x-parikshaa-kept", "1");
  return new Response(response.body, { status: response.status, headers });
}

/**
 * Files a copy, beside the answer and never before it: what a learner waits for has come already, and the browser's
 * storage can be slow, full, or stand still. The worker stays up until it is filed.
 */
function keep(event, name, write) {
  event.waitUntil(caches.open(name).then(write).catch(() => undefined));
}

/** A kept copy, if the storage says so within a second; else as if there were none. */
function kept(name, key) {
  return Promise.race([
    caches
      .open(name)
      .then((cache) => cache.match(key))
      .catch(() => undefined),
    new Promise((resolve) => setTimeout(() => resolve(undefined), 1000)),
  ]);
}

/** The network, kept for later; the kept copy when there is no network. */
async function dayFirstFromNetwork(event) {
  const { request } = event;
  // A query, not a fragment: the cache ignores fragments when it matches.
  const key = `${request.url}?who=${await who(request)}`;
  try {
    const response = await fetch(request);
    if (response.ok) {
      const copy = response.clone();
      keep(event, DAY, (cache) => cache.put(key, copy));
    }
    // Signed out: nothing of theirs is kept under that session any more.
    else if (response.status === 401) keep(event, DAY, (cache) => cache.delete(key));
    return response;
  } catch (error) {
    const copy = await kept(DAY, key);
    if (copy !== undefined) return asKept(copy);
    throw error;
  }
}

async function page(event) {
  try {
    const response = await fetch(event.request);
    if (response.ok) {
      const copy = response.clone();
      keep(event, SHELL, (cache) => cache.put("shell", copy));
    }
    return response;
  } catch (error) {
    const copy = await kept(SHELL, "shell");
    if (copy !== undefined) return copy;
    throw error;
  }
}

/** Hashed file names never change: the kept copy is the copy. */
async function asset(event) {
  const { request } = event;
  const found = await kept(SHELL, request);
  if (found !== undefined) return found;
  const response = await fetch(request);
  if (response.ok) {
    const copy = response.clone();
    keep(event, SHELL, (cache) => cache.put(request, copy));
  }
  return response;
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (request.mode === "navigate") event.respondWith(page(event));
  else if (url.pathname.startsWith("/assets/")) event.respondWith(asset(event));
  else if (KEPT.test(url.pathname) && (url.search === "" || READING.test(url.search))) event.respondWith(dayFirstFromNetwork(event));
});

self.addEventListener("push", (event) => {
  let message = {};
  try {
    message = event.data === null ? {} : event.data.json();
  } catch {
    message = {};
  }
  const title = typeof message.title === "string" && message.title !== "" ? message.title : "Parikshaa";
  event.waitUntil(
    self.registration.showNotification(title, {
      body: typeof message.body === "string" ? message.body : "",
      tag: typeof message.tag === "string" ? message.tag : undefined,
      icon: "/icons/icon-192.png",
      badge: "/icons/icon-192.png",
      data: { url: typeof message.url === "string" ? message.url : self.registration.scope },
    }),
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  // Only a page of this site: a notification never opens anywhere else.
  let target = new URL(self.registration.scope);
  try {
    const asked = new URL(event.notification.data?.url ?? "", self.registration.scope);
    if (asked.origin === target.origin && asked.pathname.startsWith(target.pathname)) target = asked;
  } catch {
    // The site's own start, then.
  }
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((open) => {
      const same = open.find((c) => c.url === target.href);
      return same !== undefined ? same.focus() : self.clients.openWindow(target.href);
    }),
  );
});
