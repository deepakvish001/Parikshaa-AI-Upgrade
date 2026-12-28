// Skynote's own script, as they send it to every site that shows their weather.
const script = `(() => {
  const page = document.documentElement.dataset;
  // Skynote counts every run, and sends a bill for it.
  page.weatherRuns = String(Number(page.weatherRuns ?? 0) + 1);
  page.weatherStart = page.site === "usable" ? "after" : "before";
  const now = {
    Ghat: "24°C, light wind from the river",
    Tekdi: "19°C, mist until nine",
  };
  window.skynote = {
    draw(box, ward) {
      box.textContent = ward + ": " + (now[ward] ?? "no weather post here");
    },
  };
})();
`;

export const dynamic = "force-static";

export function GET() {
  return new Response(script, { headers: { "content-type": "text/javascript; charset=utf-8" } });
}
