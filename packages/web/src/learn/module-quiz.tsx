import { useId } from "react";
import { useLessonQuizzes } from "./api-tools.ts";
import { SetScreen } from "./set-player.tsx";
import "./learn-tools.css";

const MQ = { module: "Module quiz", topic: "Topic quiz" } as const;

/**
 * After a lesson, the quizzes staff placed there (a module's after its last lesson), while the `moduleQuizzes` feature is on. Lane G's (docs/learn/launch/tp-all/SEAM.md).
 * Nothing while they load, when there are none, or when the read fails: the lesson itself is whole without them.
 */
export function ModuleQuiz({ slug }: { readonly slug: string }) {
  const id = useId();
  const quizzes = useLessonQuizzes(slug);
  if (quizzes.data === undefined || quizzes.data.length === 0) return null;
  return (
    <>
      {quizzes.data.map((q) => (
        <section key={q.id} className="lg-module" aria-labelledby={`${id}-${q.id}`}>
          <p className="ln-sr" id={`${id}-${q.id}`}>
            {q.kind === "module_quiz" ? MQ.module : MQ.topic}
          </p>
          <SetScreen id={q.id} eyebrow={q.kind === "module_quiz" ? MQ.module : MQ.topic} level={2} />
        </section>
      ))}
    </>
  );
}
