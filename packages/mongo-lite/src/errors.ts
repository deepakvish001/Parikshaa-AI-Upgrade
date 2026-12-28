import type { Doc } from "./values.js";

/** The names MongoDB gives its error codes: the ones this server can answer with. */
const NAMES: Record<number, string> = {
  1: "InternalError",
  2: "BadValue",
  9: "FailedToParse",
  14: "TypeMismatch",
  16: "InvalidLength",
  20: "IllegalOperation",
  26: "NamespaceNotFound",
  27: "IndexNotFound",
  28: "PathNotViable",
  34: "CannotBackfillArray",
  40: "ConflictingUpdateOperators",
  43: "CursorNotFound",
  48: "NamespaceExists",
  52: "DollarPrefixedFieldName",
  53: "InvalidIdField",
  54: "NotSingleValueField",
  55: "InvalidDBRef",
  56: "EmptyFieldName",
  59: "CommandNotFound",
  66: "ImmutableField",
  67: "CannotCreateIndex",
  72: "InvalidOptions",
  73: "InvalidNamespace",
  85: "IndexOptionsConflict",
  86: "IndexKeySpecsConflict",
  112: "WriteConflict",
  115: "CommandNotSupported",
  121: "DocumentValidationFailure",
  168: "InvalidPipelineOperator",
  197: "InvalidIndexSpecificationOption",
  238: "NotImplemented",
  241: "ConversionFailure",
  251: "NoSuchTransaction",
  256: "TransactionCommitted",
  263: "OperationNotSupportedInTransaction",
  11000: "DuplicateKey",
  40414: "IDLFailedToParse",
  40415: "IDLUnknownField",
};

/** An error as the real server would send it: its code, its name and its words. */
export class MongoError extends Error {
  readonly codeName: string;
  constructor(
    readonly code: number,
    message: string,
    /** Fields sent beside the code: `keyPattern`, `keyValue`, `errInfo`, `errorLabels`. */
    readonly extra: Doc = {},
  ) {
    super(message);
    this.codeName = NAMES[code] ?? `Location${code}`;
  }
}

/** Something MongoDB has and this server does not. It always names the thing: never a silent wrong answer. */
export function notHere(what: string): MongoError {
  return new MongoError(238, `Parikshaa's practice database does not have ${what}. (Real MongoDB does.)`);
}
