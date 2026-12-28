/** The address is not one of the lab's: the server answers 422. */
export class BadAddress extends Error {
  status = 422;
  message = "We do not fetch from this address";
}

/** The address is right, but the lab does not give the file: the server answers 502. */
export class LabFault extends Error {
  status = 502;
  message = "The lab did not give the report";
}
