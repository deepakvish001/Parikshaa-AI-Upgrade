import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRef, useState } from "react";
import type { MyApplication } from "./client.ts";
import { useHire } from "./context.tsx";
import { useFocusAfter } from "./focus.ts";
import { Area, Box, Button, Note, Refused } from "./kit.tsx";
import { mineKey } from "./queries.ts";
import { ago, moment } from "./words.ts";

/**
 * What the company asked, to be answered in words within a day (docs/hire/lanes/L2.md, section 6). The page says what is
 * asked, by when, and who reads the answer; the server sends nothing of why, and the page does not guess.
 */
type Question = MyApplication["questions"][number];
const MAX = 2000;

export function Questions({ a }: { readonly a: MyApplication }) {
  const open = a.questions.find((q) => q.open);
  const past = a.questions.filter((q) => !q.open);
  const title = useRef<HTMLHeadingElement>(null);
  // After it is sent, the form is gone: the reader's place is what they sent.
  useFocusAfter(open?.id, title);
  return (
    <>
      {open === undefined ? null : <Answer key={open.id} a={a} q={open} />}
      {past.length === 0 ? null : (
        <Box
          title={
            <span ref={title} tabIndex={-1}>
              What you were asked
            </span>
          }
        >
          <ol className="hj-messages">
            {past.map((q) => (
              <li key={q.id}>
                <b>{q.question}</b>
                {q.answer === null ? <p>You did not answer in time. That is not held against you by itself.</p> : <p>{q.answer}</p>}
                <span className="hj-mut">{q.answeredAt === null ? `Asked ${ago(q.askedAt)}` : `You answered ${ago(q.answeredAt)}`}</span>
              </li>
            ))}
          </ol>
        </Box>
      )}
    </>
  );
}

function Answer({ a, q }: { readonly a: MyApplication; readonly q: Question }) {
  const { client } = useHire();
  const queries = useQueryClient();
  const [words, setWords] = useState("");
  const [missing, setMissing] = useState(false);
  const send = useMutation({
    mutationFn: () => client.call<MyApplication>("POST", `/candidate/applications/${encodeURIComponent(a.id)}/questions/${encodeURIComponent(q.id)}/answer`, { answer: words.trim() }),
    onSuccess: (now) => {
      queries.setQueryData([...mineKey, "applications", a.id], now);
      void queries.invalidateQueries({ queryKey: [...mineKey, "applications"] });
    },
  });
  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        if (words.trim() === "") return setMissing(true);
        send.mutate();
      }}
    >
      <Box
        title={`${a.company.name} asks you`}
        sub={`Answer by ${moment(q.answerBy)}`}
        foot={
          <Button type="submit" look="primary" busy={send.isPending}>
            Send my answer
          </Button>
        }
      >
        <p className="hj-question">{q.question}</p>
        <Area
          label="Your answer"
          hint={`In your own words, in any language. ${a.company.name}'s hiring team reads it. You cannot change it after you send it.`}
          error={missing && words.trim() === "" ? "Write your answer first." : null}
          rows={5}
          maxLength={MAX}
          value={words}
          onValue={setWords}
        />
        <Note>If you cannot answer in time, that is not held against you by itself.</Note>
        {send.isError ? <Refused error={send.error} /> : null}
      </Box>
    </form>
  );
}
