import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { CompanyPlace as Place } from "./hire-api.ts";
import { Ask, Box, Btn, careersUrl, Field, Foot, LinkBox, Note, Read, useAct, useHire, wordsOf } from "./hire-kit.tsx";

/** Where the company is and its size, for its careers page and jobs; and that page's short address, picked once. */
export default function CompanyPlace() {
  const { api } = useHire();
  const place = useQuery({ queryKey: ["hire", "place"], queryFn: () => api.place() });
  return (
    <Read query={place} what="Loading where the company is">
      {(p) => (
        <>
          <Where key={`${p.city}/${p.people}`} place={p} />
          <Address place={p} />
        </>
      )}
    </Read>
  );
}

function Where({ place }: { place: Place }) {
  const { api, can } = useHire();
  const mayChange = can("hire:manage");
  const [city, setCity] = useState(place.city);
  const [people, setPeople] = useState(place.people === null ? "" : String(place.people));
  const save = useAct((said: Pick<Place, "city" | "people">) => api.savePlace(said), { said: "Saved.", quiet: true });
  const count = people.trim();
  const next = { city: city.trim(), people: count === "" ? null : Number(count) };
  const fine = count === "" || (/^\d{1,7}$/.test(count) && Number(count) >= 1);
  const same = next.city === place.city && next.people === place.people;
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (fine && !same) save.mutate(next);
      }}
    >
      <Box title="Where you are" sub="On your careers page and your jobs, once Parikshaa has verified your company">
        <div className="hr-pad hr-stack">
          <div className="hr-g2">
            <Field label="Head office city" value={city} maxLength={80} disabled={!mayChange} onText={setCity} />
            <Field label="People who work there" inputMode="numeric" value={people} disabled={!mayChange} aria-invalid={!fine || undefined} hint={fine ? "About how many" : "Write a whole number, such as 120"} onText={setPeople} />
          </div>
          {save.error === null ? null : <Note tone="bad">{wordsOf(save.error)}</Note>}
        </div>
        {mayChange ? (
          <Foot>
            <span className="hr-grow" />
            <Btn type="submit" kind="main" busy={save.isPending} disabled={!fine || same}>
              Save
            </Btn>
          </Foot>
        ) : null}
      </Box>
    </form>
  );
}

function Address({ place }: { place: Place }) {
  const { api, can } = useHire();
  const [typed, setTyped] = useState("");
  const [sure, setSure] = useState(false);
  const choose = useAct((address: string) => api.chooseAddress(address), { said: "This is your address now.", quiet: true, then: () => setSure(false) });
  const next = typed.trim().toLowerCase();
  const asks = place.address === null && place.mayChoose && can("hire:manage");
  const shut = () => {
    if (!choose.isPending) setSure(false);
  };
  return (
    <>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (next === "") return;
          choose.reset();
          setSure(true);
        }}
      >
        <Box title="Short address" sub="For your careers page">
          <div className="hr-pad hr-stack">
            {place.address !== null ? (
              <>
                <LinkBox url={careersUrl(place.address)} label="Copy the short address" />
                <p className="hr-mut hr-sm">It is yours for good. Write to us if it must change: the old one will still open your page.</p>
              </>
            ) : asks ? (
              <>
                <Field label="Address" value={typed} maxLength={40} autoCapitalize="none" autoComplete="off" spellCheck={false} placeholder="Such as tarang" hint="Letters, digits and dashes. You pick it once." onText={setTyped} />
                {next === "" ? null : <p className="hr-mut hr-sm">{careersUrl(next).replace(/^https?:\/\//, "")}</p>}
              </>
            ) : (
              <p className="hr-mut">{place.mayChoose ? "Someone who manages jobs can pick one." : "You can pick one once Parikshaa has verified your company."}</p>
            )}
          </div>
          {asks ? (
            <Foot>
              <span className="hr-grow" />
              <Btn type="submit" kind="main" disabled={next === ""}>
                Use this address
              </Btn>
            </Foot>
          ) : null}
        </Box>
      </form>
      {!sure ? null : (
        <Ask
          title="Use this address for good?"
          onClose={shut}
          foot={
            <>
              <span className="hr-grow" />
              <Btn onClick={shut}>Cancel</Btn>
              <Btn kind="main" busy={choose.isPending} onClick={() => choose.mutate(next)}>
                Use it
              </Btn>
            </>
          }
        >
          <p>
            <b>{careersUrl(next).replace(/^https?:\/\//, "")}</b>
          </p>
          <p className="hr-sub">You cannot change it yourself later. Your page's present link goes on working.</p>
          {choose.error === null ? null : <Note tone="bad">{wordsOf(choose.error)}</Note>}
        </Ask>
      )}
    </>
  );
}
