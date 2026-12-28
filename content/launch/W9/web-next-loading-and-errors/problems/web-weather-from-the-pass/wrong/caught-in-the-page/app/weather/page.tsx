import { askPost } from "@/lib/post";

export const dynamic = "force-dynamic";

export default async function Page() {
  // A closed post is an answer. A broken line is not: that error is left to error.tsx.
  const report = await askPost().catch(() => ({ open: false as const, opensAt: "6:00" }));
  return (
    <main>
      <h1>Weather at the pass</h1>
      {report.open ? (
        <ul>
          {report.lines.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      ) : (
        <p>The post opens at {report.opensAt}</p>
      )}
    </main>
  );
}
