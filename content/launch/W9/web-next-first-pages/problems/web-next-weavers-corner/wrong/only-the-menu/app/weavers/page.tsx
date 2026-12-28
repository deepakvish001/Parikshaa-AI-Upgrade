import QuestionBox from "@/components/question-box";

export default function WeaversPage() {
  return (
    <>
      <QuestionBox />
      <main>
        <h1>The weavers</h1>
        <ul className="list">
          <li>Meena Bawne: Paithani borders, 22 years at the loom</li>
          <li>Yusuf Ansari: Banarasi brocade, third in his family</li>
          <li>Lakhmi Das: Assam eri silk, teaches at her village school</li>
        </ul>
      </main>
    </>
  );
}
