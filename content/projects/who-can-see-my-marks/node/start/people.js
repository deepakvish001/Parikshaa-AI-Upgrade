// Who is asking. It is finished. In life these keys come from a login.
const PEOPLE = {
  "key-riya": { id: "riya", role: "student", subjects: [] },
  "key-aman": { id: "aman", role: "student", subjects: [] },
  "key-zoya": { id: "zoya", role: "student", subjects: [] },
  "key-iyer": { id: "iyer", role: "teacher", subjects: ["maths", "statistics"] },
  "key-khan": { id: "khan", role: "teacher", subjects: ["physics"] },
  "key-office": { id: "office", role: "office", subjects: [] },
};

/** The person behind "Bearer key-riya", or undefined. */
export const whoIs = (header) => PEOPLE[/^Bearer ([\w-]+)$/.exec(header ?? "")?.[1]];
