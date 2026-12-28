import { askPost } from "@/lib/post";

export const dynamic = "force-dynamic";

export default async function Page() {
  const report = await askPost();
  return (
    <main>
      <h1>Weather at the pass</h1>
      <ul>{report.open && report.lines.map((line) => <li key={line}>{line}</li>)}</ul>
    </main>
  );
}
