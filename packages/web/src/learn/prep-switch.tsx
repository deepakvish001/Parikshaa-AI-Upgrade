import { useEffect, useRef, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Check, ChevronsUpDown, LayoutGrid, Plus } from "lucide-react";
import { PlannerApi, usePlans } from "./api-planner.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { Failed, Loading, useLearnData, useSettings } from "./data.tsx";
import { daysFrom, plural, saidBy, today, useRefresh } from "./planner-parts.tsx";
import { prepLook } from "./prep-look.tsx";
import "./prep-switch.css";

/** The address of a new prep: the page that asks, or the wizard where a site has that page off. */
export const useNewPrep = (): string => (useSettings().features.planPage ? "plan/ask" : "plan/new");

const ROUND = 2 * Math.PI * 15;
const Ring = ({ done, of }: { readonly done: number; readonly of: number }) => (
  <svg className="ps-ring" viewBox="0 0 38 38" aria-hidden="true">
    <circle cx="19" cy="19" r="15" />
    <circle cx="19" cy="19" r="15" transform="rotate(-90 19 19)" strokeDasharray={ROUND} strokeDashoffset={ROUND * (1 - (of === 0 ? 0 : done / of))} />
  </svg>
);

/** The prep's name as the page's heading, which opens the learner's other preps to go to (docs/learn/mock-v7, prep.js `menu`). */
export function PrepSwitch({ name, as: Heading = "h1" }: { readonly name: string; readonly as?: "h1" | "h2" }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const away = (event: PointerEvent) => {
      if (!(event.target instanceof Node) || box.current?.contains(event.target) !== true) setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);
  return (
    <div
      className="ps-box"
      ref={box}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return;
        event.stopPropagation();
        setOpen(false);
        button.current?.focus();
      }}
      onBlur={(event) => {
        if (event.relatedTarget instanceof Node && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <Heading className="ps-h">
        <button type="button" ref={button} aria-expanded={open} onClick={() => setOpen(!open)}>
          <span>{name}</span>
          <ChevronsUpDown aria-hidden="true" />
        </button>
      </Heading>
      {open ? <Choices onDone={() => setOpen(false)} /> : null}
    </div>
  );
}

function Choices({ onDone }: { readonly onDone: () => void }) {
  const { notify } = useLearn();
  const { client } = useLearnData();
  const refresh = useRefresh();
  const plans = usePlans();
  const newPrep = useNewPrep();
  const go = useMutation({
    mutationFn: (plan: string) => new PlannerApi(client).openPlan(plan),
    onSuccess: async () => {
      await refresh();
      onDone();
    },
    onError: (error) => notify({ tone: "error", text: saidBy(error) }),
  });
  const now = today();
  return (
    <div className="ps-pop" role="group" aria-label="My preps">
      {plans.isPending ? (
        <Loading />
      ) : plans.isError ? (
        <Failed error={plans.error} onRetry={() => void plans.refetch()} retrying={plans.isFetching} headingLevel={2} />
      ) : (
        plans.data.map((p) => (
          <button key={p.id} type="button" className={`ps-row ln-tone ln-t-${prepLook(p.name).tone}`} aria-current={p.open ? "true" : undefined} disabled={go.isPending} onClick={() => (p.open ? onDone() : go.mutate(p.id))}>
            <Ring done={p.done} of={p.total} />
            <span className="ln-grow">
              <b>{p.name}</b>
              <small>
                {p.done} of {p.total}, <span className="ln-dated">{plural(Math.max(0, daysFrom(now, p.deadline)), "day")}</span> left
              </small>
            </span>
            {p.open ? <Check className="ps-on" aria-hidden="true" /> : null}
          </button>
        ))
      )}
      <ScreenLink to="plan/all" className="ps-row ps-first" onFollow={onDone}>
        <LayoutGrid aria-hidden="true" />
        All my preps
      </ScreenLink>
      <ScreenLink to={newPrep} className="ps-row" onFollow={onDone}>
        <Plus aria-hidden="true" />
        New prep
      </ScreenLink>
    </div>
  );
}
