import { useToast } from "@parikshaa/brand/ui";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRef, useState, type FormEvent } from "react";
import type { Profile } from "./client.ts";
import { useHire } from "./context.tsx";
import { useFocusAfter } from "./focus.ts";
import { Ask, Box, Button, Field, Head, Lines, Loading, NotLoaded, Note, Refused } from "./kit.tsx";
import { formOf, NUMBERS, profileOf, type FormFaults, type ProfileForm } from "./profile-form.ts";
import { LearnOnProfile } from "./Learn.tsx";
import { mineKey, useApplications, useLearn, useMe, useProfile } from "./queries.ts";
import { Resume, save } from "./Resume.tsx";
import { navigate, hrefs } from "./routes.ts";
import { readSession } from "./session.ts";
import { digits } from "./SignIn.tsx";
import { useTitle } from "./title.ts";
import { ago } from "./words.ts";

/** The candidate's profile, where they are signed in, their data, and leaving (docs/HIRE-V2.md §2, §10 S19, B20). */
export default function HireProfile() {
  const profile = useProfile();
  const me = useMe();
  useTitle("Profile", { noindex: true });
  if (profile.isPending) return <Loading boxes={[60, 420]} />;
  if (profile.data === undefined) return <NotLoaded error={profile.error} onAgain={() => void profile.refetch()} />;
  return (
    <div className="hj-pg">
      <Head title="Profile" sub={`One profile for every company.${me.data === undefined ? "" : ` You sign in as ${me.data.email}.`}`} />
      <div className="hj-two">
        <div className="hj-stack">
          <Box title="Resume">
            <OnFile profile={profile.data} />
          </Box>
          <About profile={profile.data} />
        </div>
        <div className="hj-stack">
          <Box title="What companies may see">
            <Lines
              items={[
                ["eye", "Only a company you apply to sees your profile, as it was when you applied"],
                ["file-text", "Changing it here does not change what you have already sent"],
              ]}
            />
          </Box>
          <LearnBox />
          <Devices />
          <Data />
        </div>
      </div>
    </div>
  );
}

function OnFile({ profile }: { readonly profile: Profile }) {
  const { client } = useHire();
  const queries = useQueryClient();
  const { resume } = profile;
  const applications = useApplications();
  const [asked, setAsked] = useState(false);
  // Each application takes the resume on file as it is sent, so this one is in all sent since it was added.
  const used = resume === null ? 0 : (applications.data ?? []).filter((a) => Date.parse(a.appliedAt) >= Date.parse(resume.at)).length;
  const download = useMutation({ mutationFn: client.resumeFile, onSuccess: (file) => save(file, resume!.name) });
  const remove = useMutation({
    mutationFn: client.deleteResume,
    onSuccess: (next) => {
      setAsked(false);
      queries.setQueryData([...mineKey, "profile"], next);
    },
  });
  return (
    <>
      <Resume resume={resume} used={used}>
        {resume === null ? null : (
          <>
            <Button size="s" icon="download" busy={download.isPending} onClick={() => download.mutate()}>
              Download
            </Button>
            <Button size="s" icon="trash-2" onClick={() => setAsked(true)}>
              Remove
            </Button>
          </>
        )}
      </Resume>
      {download.isError ? <Refused error={download.error} /> : null}
      {asked ? (
        <Ask
          title="Remove your resume?"
          busy={remove.isPending}
          onClose={() => setAsked(false)}
          foot={
            <>
              <Button onClick={() => setAsked(false)}>Keep it</Button>
              <Button look="danger" busy={remove.isPending} onClick={() => remove.mutate()}>
                Remove
              </Button>
            </>
          }
        >
          <p className="hj-sub">It goes from your profile now. Companies you have applied to keep the copy you sent them.</p>
          {remove.isError ? <Refused error={remove.error} /> : null}
        </Ask>
      ) : null}
    </>
  );
}

function About({ profile }: { readonly profile: Profile }) {
  const { client } = useHire();
  const queries = useQueryClient();
  const toast = useToast();
  const [form, setForm] = useState<ProfileForm>(() => formOf(profile));
  const [faults, setFaults] = useState<FormFaults>({});
  const at = useRef<HTMLFormElement>(null);
  const saving = useMutation({
    mutationFn: client.saveProfile,
    onSuccess: (saved) => {
      queries.setQueryData([...mineKey, "profile"], saved);
      void queries.invalidateQueries({ queryKey: [...mineKey, "me"] });
      setForm(formOf(saved));
      toast("Saved", "success");
    },
  });
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (saving.isPending) return;
    const { faults: found, value } = profileOf(form);
    setFaults(found);
    if (Object.keys(found).length === 0) saving.mutate(value);
    else setTimeout(() => at.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
  };
  const field = (key: keyof ProfileForm) => ({ value: form[key], onValue: (next: string) => {
      setForm((was) => ({ ...was, [key]: next }));
      setFaults(({ [key]: _mended, ...others }) => others);
    }, error: faults[key] ?? null });
  return (
    <form ref={at} onSubmit={submit} noValidate>
      <Box
        title="About you"
        foot={
          <Button type="submit" look="primary" busy={saving.isPending}>
            Save
          </Button>
        }
      >
        <div className="hj-g2">
          <Field label="Name" autoComplete="name" maxLength={120} {...field("name")} />
          <Field label="Phone" type="tel" autoComplete="tel" maxLength={20} {...field("phone")} />
          <Field label="City" autoComplete="address-level2" maxLength={80} {...field("location")} />
          <Field label="Current company" autoComplete="organization" maxLength={120} {...field("currentCompany")} />
        </div>
        <Field label="One line about your work" maxLength={120} {...field("headline")} />
        <div className="hj-g2">
          {(Object.keys(NUMBERS) as (keyof typeof NUMBERS)[]).map((key) => (
            <Field key={key} label={NUMBERS[key].label} inputMode="decimal" {...field(key)} />
          ))}
        </div>
        <Field label="Skills" hint="With a comma between them, such as SQL, React, Excel" {...field("skills")} />
        <Field label="GitHub" type="url" maxLength={300} {...field("github")} />
        <Field label="LinkedIn" type="url" maxLength={300} {...field("linkedin")} />
        <Field label="Your own page or work" type="url" maxLength={300} {...field("portfolio")} />
        {saving.isError ? <Refused error={saving.error} /> : null}
      </Box>
    </form>
  );
}

function LearnBox() {
  const learn = useLearn();
  return learn.data === undefined || learn.data.site === null ? null : (
    <Box title="Your Learn record">
      <LearnOnProfile />
    </Box>
  );
}

/** Where they are signed in, asked for when they want to know (the server names no device: it keeps none). */
function Devices() {
  const { client, forget } = useHire();
  const list = useMutation({ mutationFn: client.export });
  const everywhere = useMutation({ mutationFn: client.signOutEverywhere, onSuccess: forget });
  const sessions = list.data?.sessions;
  const shown = useRef<HTMLUListElement>(null);
  useFocusAfter(sessions !== undefined, shown);
  return (
    <Box
      title="Where you are signed in"
      foot={
        <Button size="s" icon="log-out" busy={everywhere.isPending} onClick={() => everywhere.mutate()}>
          Sign out everywhere
        </Button>
      }
    >
      <p className="hj-sub">{readSession()?.kept === true ? "You stay signed in on this device for 14 days from your last visit." : "On this device you are signed out when you close the tab."}</p>
      {sessions === undefined ? (
        <div>
          <Button size="s" busy={list.isPending} onClick={() => list.mutate()}>
            Show every sign-in
          </Button>
        </div>
      ) : (
        <ul ref={shown} className="hj-asked" aria-label="Sign-ins" tabIndex={-1}>
          {sessions.map((s, i) => (
            <li key={i}>
              Signed in {ago(s.createdAt)}
              <p>{s.kept ? "Kept on that device" : "For one tab"}</p>
            </li>
          ))}
        </ul>
      )}
      {list.isError ? <Refused error={list.error} /> : null}
      {everywhere.isError ? <Refused error={everywhere.error} /> : null}
    </Box>
  );
}

function Data() {
  const { client } = useHire();
  const [leaving, setLeaving] = useState(false);
  const download = useMutation({
    mutationFn: client.export,
    onSuccess: (data) => save(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }), "parikshaa-account.json"),
  });
  return (
    <Box
      title="Your data"
      foot={
        <>
          <Button size="s" icon="download" busy={download.isPending} onClick={() => download.mutate()}>
            Download my data
          </Button>
          <Button size="s" onClick={() => setLeaving(true)}>
            Delete my account
          </Button>
        </>
      }
    >
      <p className="hj-sub">The download has your account, your profile, your sign-ins and which applications are yours.</p>
      {download.isError ? <Refused error={download.error} /> : null}
      {leaving ? <Leave onClose={() => setLeaving(false)} /> : null}
    </Box>
  );
}

/** Deleting the account: what goes, then a fresh code from their email (S19). */
function Leave({ onClose }: { readonly onClose: () => void }) {
  const { client, forget } = useHire();
  const toast = useToast();
  const learn = useLearn().data?.ifDeleted ?? null;
  const [code, setCode] = useState("");
  const [short, setShort] = useState(false);
  const send = useMutation({ mutationFn: client.stepUp });
  const erase = useMutation({
    mutationFn: () => client.deleteAccount(code),
    onSuccess: () => {
      forget();
      navigate(hrefs.applications, { replace: true });
      toast("Your account is deleted.", "success");
    },
  });
  const busy = send.isPending || erase.isPending;
  const go = () => {
    if (erase.isPending) return;
    setShort(code.length !== 6);
    if (code.length === 6) erase.mutate();
  };
  return (
    <Ask
      title="Delete your account?"
      busy={busy}
      onClose={onClose}
      foot={
        <>
          <Button look="primary" onClick={onClose}>
            Keep my account
          </Button>
          {send.isSuccess ? (
            <Button look="danger" busy={erase.isPending} onClick={go}>
              Delete my account
            </Button>
          ) : (
            <Button look="danger" busy={send.isPending} onClick={() => send.mutate()}>
              Email me a code
            </Button>
          )}
        </>
      }
    >
      <p className="hj-sub">This withdraws every open application and erases your profile and resume. A company that has hired you keeps your name and the offer. It cannot be undone.</p>
      {learn === null ? null : (
        <>
          <p className="hj-sub">{learn.en}</p>
          <p className="hj-sub" lang="hi">
            {learn.hi}
          </p>
        </>
      )}
      {send.isSuccess ? (
        <form
          className="hj-form"
          onSubmit={(event) => {
            event.preventDefault();
            go();
          }}
        >
          <Note>We have sent a code to your email. Enter it to delete your account.</Note>
          <Field label="Six-digit code" autoFocus autoComplete="one-time-code" inputMode="numeric" value={code} onValue={(typed) => setCode(digits(typed))} error={short ? "The code has six digits." : null} />
        </form>
      ) : null}
      {send.isError ? <Refused error={send.error} /> : null}
      {erase.isError ? <Refused error={erase.error} /> : null}
    </Ask>
  );
}
