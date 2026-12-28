import { GateBoard } from "@/components/gate-board";

export default function Page() {
  return (
    <main>
      <h1>The board at the gate</h1>
      <GateBoard />
      <p className="soft">
        It asks <code>/api/next-trek</code> and shows the answer.
      </p>
    </main>
  );
}
