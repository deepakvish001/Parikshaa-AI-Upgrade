import { useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import { Applicant } from "./decide-kit.tsx";
import { Btn, Face, Head, None, Read, Tag, useHire } from "./hire-kit.tsx";
import { standing } from "./hire-words.ts";
import { OfferOf } from "./offer-panel.tsx";
import { everyoneIn, type Standing } from "./round-people.ts";

/** Everyone in an offer round, over every job: those ready for one, those with one, and those hired. */

const ORDER = ["Ready for an offer", "Offer sent", "Answered", "Hired", "Over"] as const;
type Part = (typeof ORDER)[number];
function partOf(p: Standing): Part {
  if (p.status === "hired") return "Hired";
  if (p.status !== "active") return "Over";
  const now = p.current?.status ?? "pending";
  return now === "invited" ? "Offer sent" : now === "pending" ? "Ready for an offer" : "Answered";
}

export default function HireOffers() {
  const { api, can } = useHire();
  const query = useQuery({ queryKey: ["hire", "offers"], queryFn: () => everyoneIn(api, ["offer"]) });
  const [open, setOpen] = useState<Standing | null>(null);
  const page = useRef<HTMLDivElement>(null);
  const from = useRef<string | null>(null);
  useEffect(() => {
    if (open !== null) {
      from.current = open.id;
      page.current?.querySelector("h1")?.focus();
    } else if (from.current !== null) document.getElementById(`hd-open-${from.current}`)?.focus();
  }, [open]);
  if (open !== null) {
    return (
      <div className="hr-page hr-narrow" ref={page}>
        <Head title={open.name} sub={open.job.title}>
          <Btn icon={ArrowLeft} onClick={() => setOpen(null)}>
            All offers
          </Btn>
        </Head>
        <OfferOf applicationId={open.id} job={{ id: open.job.id, title: open.job.title, location: open.job.location, rounds: [open.round] }} />
      </div>
    );
  }
  return (
    <div className="hr-page">
      <Head title="Offers" sub="An offer opens only for the candidate, signed in, and is answered once." />
      <Read query={query} what="Loading the offers">
        {({ people, more }) =>
          people.length === 0 ? (
            <section className="hr-box">
              <None>Nobody is in an offer round right now.</None>
            </section>
          ) : (
            <>
              {ORDER.map((part) => {
                const here = people.filter((p) => partOf(p) === part);
                return here.length === 0 ? null : (
                  <section key={part} className="hr-box" aria-label={part}>
                    <h2 className="hd-day">{part}</h2>
                    <ul className="hr-lines">
                      {here.map((p) => {
                        const [words, tone] = part === "Answered" ? (["Open to see", "info"] as const) : standing(p, "offer");
                        const make = part === "Ready for an offer" && can("hire:offer");
                        return (
                          <li key={p.id} className="hd-row">
                            <Face name={p.name} />
                            <div className="hr-grow">
                              <Applicant jobId={p.job.id} id={p.id} name={p.name} />
                              <p>{p.job.title}</p>
                            </div>
                            {part === "Ready for an offer" ? null : <Tag tone={tone}>{words}</Tag>}
                            <Btn small kind={make ? "go" : "plain"} id={`hd-open-${p.id}`} aria-label={`${make ? "Make an offer" : "Open"}: ${p.name}`} onClick={() => setOpen(p)}>
                              {make ? "Make an offer" : "Open"}
                            </Btn>
                          </li>
                        );
                      })}
                    </ul>
                  </section>
                );
              })}
              {more === 0 ? null : <p className="hr-mut hr-sm">{more} more are not in this list. Open the job to see them.</p>}
            </>
          )
        }
      </Read>
    </div>
  );
}
