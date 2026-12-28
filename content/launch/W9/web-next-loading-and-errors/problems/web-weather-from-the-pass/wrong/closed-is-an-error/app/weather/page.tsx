import { askPost } from "@/lib/post";

export const dynamic = "force-dynamic";

export default async function Page() {
  // A closed post is an answer. A broken line is not: that error is left to error.tsx.
  const report = await askPost();
  if (!report.open) throw new Error(`The post opens at ${report.opensAt}`);
  return (
    <main>
      <h1>Weather at the pass</h1>
      <ul>
        {report.lines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </main>
  );
}
