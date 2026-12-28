import QuestionBox from "@/components/question-box";

export default function DyesPage() {
  return (
    <>
      <QuestionBox />
      <main>
        <h1>Dyes</h1>
        <ul className="list">
          <li>Red: madder root, boiled for two hours</li>
          <li>Blue: indigo, dipped five times and dried in the air</li>
          <li>Yellow: turmeric and pomegranate skin</li>
        </ul>
      </main>
    </>
  );
}
