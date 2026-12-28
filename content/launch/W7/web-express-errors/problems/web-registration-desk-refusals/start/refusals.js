// Our own refusals: the caller may read them.
export class DeskError extends Error {
  constructor(status, code, message) {
    super(message);
    this.name = "DeskError";
    this.status = status;
    this.code = code;
  }
}

// Checks what a caller sent. The zod error that comes out of here says whose fault it is: status 400.
export function readInput(schema, sent) {
  try {
    return schema.parse(sent ?? {});
  } catch (error) {
    error.status = 400;
    throw error;
  }
}
