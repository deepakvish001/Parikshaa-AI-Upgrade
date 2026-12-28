// `as const` keeps each text itself in its type, not only "some string".
export const templates = {
  class: "Hello {name}, class at {time} in {room}. Please come before {time}.",
  absent: "Dear parent of {name}, your child was not in the {subject} class today. Has {name} been unwell?",
  fee: "We have received {amount} from {name}. Thank you.",
  holiday: "The centre is closed tomorrow. Classes start again on Monday.",
} as const;
