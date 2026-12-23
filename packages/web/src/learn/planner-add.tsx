import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useLearn } from "./context.tsx";
import { useLearnData } from "./data.tsx";
import { saidBy, today, useRefresh } from "./planner-parts.tsx";

/** A task of the learner's own, for today. */
export function AddTask() {
  const { notify } = useLearn();
  const { client } = useLearnData();
  const refresh = useRefresh();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [minutes, setMinutes] = useState(30);
  const add = useMutation({
    mutationFn: () => client.addTask(title.trim(), minutes, today()),
    onSuccess: async () => {
      setTitle("");
      setOpen(false);
      await refresh();
    },
    onError: (error) => notify({ tone: "error", text: saidBy(error) }),
  });
  if (!open) {
    return (
      <button type="button" className="lc-add" onClick={() => setOpen(true)}>
        + Add a task
      </button>
    );
  }
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (title.trim() !== "") add.mutate();
  };
  return (
    <form className="lc-add-form" onSubmit={submit}>
      <label className="ln-field">
        <span>Task</span>
        <input className="ln-input" value={title} maxLength={200} required autoFocus onChange={(e) => setTitle(e.target.value)} />
      </label>
      <label className="ln-field">
        <span>Minutes</span>
        <input className="ln-input" type="number" min={1} max={600} required value={minutes} onChange={(e) => setMinutes(Number(e.target.value))} />
      </label>
      <button type="submit" className="ln-btn ln-btn-pri" disabled={add.isPending}>
        Add
      </button>
      <button type="button" className="ln-btn" onClick={() => setOpen(false)}>
        Cancel
      </button>
    </form>
  );
}
