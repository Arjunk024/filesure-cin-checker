
export type IdentifierType = "CIN" | "LLPIN";

export type ValidationStatus =
  | "valid"
  | "invalid"
  | "review";

export interface ValidationError {
  field: string;
  message: string;
}

export interface CINDetails {
  listingStatus: "Listed" | "Unlisted";
  industryCode: string;
  stateCode: string;
  stateName: string;
  incorporationYear: number;
  companyTypeCode: string;
  companyTypeName: string | null;
  registrationNumber: string;
}

export interface LLPDetails {
  llpin: string;
}

export interface ValidationResult {
  originalInput: string;
  normalizedInput: string;
  identifierType: IdentifierType | null;
  status: ValidationStatus;
  errors: ValidationError[];
  cinDetails?: CINDetails;
  llpDetails?: LLPDetails;
  message: string;
}
