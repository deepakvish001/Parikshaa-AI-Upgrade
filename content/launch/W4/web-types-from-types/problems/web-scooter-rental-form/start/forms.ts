// The shape of each form. A number field that was left empty is `null`.
export interface RentalForm {
  name: string;
  age: number | null;
  hours: number | null;
  /** Does a second person ride along? */
  pillion: boolean;
  helmets: number | null;
}

export interface ReturnForm {
  bill: string;
  before: number | null;
  after: number | null;
}
