import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Drawer, useToast } from "@parikshaa/brand/ui";
import type { ConsoleClient } from "../api.ts";
import { failure } from "./Interviews.tsx";

/** Booking an interview (Interviews.tsx). */

const LANGUAGES = ["python", "javascript", "java", "cpp", "c", "sql", "text"] as const;

export default function Schedule({ client, onClose, onMade }: { client: ConsoleClient; onClose: () => void; onMade: (id: string) => void }) {
  const queryClient = useQueryClient();
  const toast = useToast();
  const [form, setForm] = useState({ title: "", candidateName: "", candidateRef: "", candidateEmail: "", at: "", minutes: "45", meetingUrl: "", problem: "", language: "python" });
  const [panel, setPanel] = useState<readonly string[]>([]);
  // Only someone who may see the staff list picks a panel.
  const staff = useQuery({ queryKey: ["staff"], queryFn: () => client.listStaff(), retry: false });
  const me = useQuery({ queryKey: ["me"], queryFn: () => client.me(), retry: false });
  const others = (staff.data ?? []).filter((u) => !u.disabled && u.id !== me.data?.id && u.role !== "viewer" && u.role !== "invigilator");
  const make = useMutation({
    mutationFn: () =>
      client.scheduleInterview({
        title: form.title,
        candidateName: form.candidateName,
        candidateRef: form.candidateRef,
        candidateEmail: form.candidateEmail.trim() === "" ? null : form.candidateEmail.trim(),
        // The time typed is India time.
        scheduledAt: `${form.at}:00+05:30`,
        minutes: Number(form.minutes) || 45,
        meetingUrl: form.meetingUrl.trim() === "" ? null : form.meetingUrl.trim(),
        problem: form.problem,
        language: form.language,
        panel,
      }),
    onSuccess: async (made) => {
      void queryClient.invalidateQueries({ queryKey: ["interviews"] });
      await navigator.clipboard?.writeText(made.link).catch(() => undefined);
      toast(`Scheduled. The candidate's link is copied${panel.length > 0 ? `; ${panel.length + 1} on the panel` : ""}`, "success");
      onClose();
      onMade(made.id);
    },
  });
  const field = (key: keyof typeof form, label: string, type = "text", required = false) => (
    <label className="field">
      {label}
      <input type={type} required={required} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
    </label>
  );
  return (
    <Drawer label="Schedule an interview" onClose={onClose}>
      <h2 className="dialog-title">Schedule an interview</h2>
      <form
        aria-label="Interview details"
        onSubmit={(e) => {
          e.preventDefault();
          make.mutate();
        }}
      >
        {field("title", "Interview", "text", true)}
        {field("candidateName", "Candidate's name", "text", true)}
        {field("candidateRef", "Roll number or reference")}
        {field("candidateEmail", "Candidate's email", "email")}
        {field("at", "Date and time (India time)", "datetime-local", true)}
        {field("minutes", "Minutes", "number")}
        {field("meetingUrl", "Video call link (blank for a new Jitsi room)", "url")}
        <label className="field">
          Language
          <select value={form.language} onChange={(e) => setForm({ ...form, language: e.target.value })}>
            {LANGUAGES.map((l) => (
              <option key={l}>{l}</option>
            ))}
          </select>
        </label>
        {others.length === 0 ? null : (
          <fieldset className="field">
            <legend>Also on the panel (each scores for themselves)</legend>
            {others.map((u) => (
              <label key={u.id} className="check">
                <input type="checkbox" checked={panel.includes(u.id)} disabled={!panel.includes(u.id) && panel.length >= 7} onChange={(e) => setPanel(e.target.checked ? [...panel, u.id] : panel.filter((p) => p !== u.id))} />
                {u.name}
              </label>
            ))}
          </fieldset>
        )}
        <label className="field">
          Problem to start with
          <textarea rows={5} value={form.problem} onChange={(e) => setForm({ ...form, problem: e.target.value })} />
        </label>
        {make.error === null ? null : (
          <p className="error" role="alert">
            {failure(make.error)}
          </p>
        )}
        <button type="submit" disabled={make.isPending}>
          Schedule and copy the link
        </button>
      </form>
    </Drawer>
  );
}
