const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);

async function send(path, body) {
  const res = await fetch(path, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  return { ok: res.ok, data: res.status === 204 ? {} : await res.json() };
}

const fields = (form) => Object.fromEntries(new FormData(form));

async function showHome() {
  const month = params.get("month") ?? "";
  const [me, list] = await Promise.all([
    fetch("/api/me"),
    fetch(`/api/me/deliveries?month=${encodeURIComponent(month)}`),
  ]);
  if (me.status === 401) {
    location.assign(`/signin?next=${encodeURIComponent(location.pathname + location.search)}`);
    return;
  }
  const customer = await me.json();
  $("name").textContent = customer.name;
  $("consumer").textContent = `Consumer number ${customer.consumer}`;
  $("month").value = month;
  $("month").addEventListener("change", () => location.assign(`/?month=${$("month").value}`));

  const deliveries = await list.json();
  $("none").hidden = deliveries.length > 0;
  $("deliveries").replaceChildren(
    ...deliveries.map(({ date, cylinders, paid }) => {
      const line = document.createElement("li");
      const what = document.createElement("span");
      const sum = document.createElement("strong");
      what.textContent = `${date} · ${cylinders} ${cylinders === 1 ? "cylinder" : "cylinders"}`;
      sum.textContent = `₹${paid}`;
      line.append(what, sum);
      return line;
    }),
  );
  $("signout").addEventListener("click", async () => {
    await send("/api/signout", {});
    location.assign("/signin");
  });
}

function showSignIn() {
  const link = params.get("link");
  $("signin").hidden = $("forgot").hidden = link !== null;
  $("reset").hidden = link === null;

  $("signin").addEventListener("submit", async (event) => {
    event.preventDefault();
    const { ok, data } = await send("/api/signin", { ...fields(event.target), next: params.get("next") });
    if (ok) location.assign(data.goTo);
    else $("message").textContent = data.error;
  });

  $("forgot").addEventListener("submit", async (event) => {
    event.preventDefault();
    const { data } = await send("/api/pin/forgot", fields(event.target));
    $("message").textContent = data.message;
  });

  $("reset").addEventListener("submit", async (event) => {
    event.preventDefault();
    const { ok, data } = await send("/api/pin/reset", { token: link, ...fields(event.target) });
    $("message").textContent = ok ? "Your new pin is saved. Sign in with it now." : data.error;
    if (ok) {
      $("reset").hidden = true;
      $("signin").hidden = false;
    }
  });
}

if (document.body.dataset.page === "home") showHome();
else showSignIn();
