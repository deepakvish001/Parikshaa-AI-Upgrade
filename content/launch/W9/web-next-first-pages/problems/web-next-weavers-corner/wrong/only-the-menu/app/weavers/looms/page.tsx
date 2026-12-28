import QuestionBox from "@/components/question-box";

export default function LoomsPage() {
  return (
    <>
      <QuestionBox />
      <main>
        <h1>Looms</h1>
        <ul className="list">
          <li>Pit loom: the weaver sits on the floor and works with the feet</li>
          <li>Frame loom: stands on its own, good for wide cloth</li>
          <li>Loin loom: tied round the waist, used in Nagaland</li>
        </ul>
      </main>
    </>
  );
}
