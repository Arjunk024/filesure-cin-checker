I've implemented the initial CIN validator, but I'd like to make the validation logic more robust.

Can you review my existing `cinValidator.ts` and suggest an improved TypeScript implementation?

I want the code to validate each CIN segment independently, return meaningful field-level errors, and avoid unnecessary nested conditions.

Please preserve my existing `ValidationResult` and `CINDetails` interfaces wherever possible. Explain the reasoning behind your changes.


2}import { STATE_CODES, COMPANY_TYPES } from "../data/cinMappings";
import type { ValidationResult, CINDetails } from "../types";

export function validateCIN(input: string): ValidationResult {
  const normalized = input.trim().toUpperCase();
  const errors: ValidationResult["errors"] = [];

  const result = (
    status: ValidationResult["status"],
    message: string,
    cinDetails?: CINDetails
  ): ValidationResult => ({
    originalInput: input,
    normalizedInput: normalized,
    identifierType: "CIN",
    status,
    errors,
    cinDetails,
    message,
  });

  if (!normalized) {
    errors.push({
      field: "input",
      message: "Please enter a CIN.",
    });

    return result("invalid", "Empty identifier.");
  }

  if (/\s/.test(normalized)) {
    errors.push({
      field: "input",
      message: "Internal spaces are not allowed.",
    });

    return result("invalid", "CIN contains internal whitespace.");
  }

  if (normalized.length !== 21) {
    errors.push({
      field: "length",
      message: `Expected 21 characters, received ${normalized.length}.`,
    });

    return result("invalid", "Incorrect CIN length.");
  }

  // Position 1: Listing status
  const listingCode = normalized[0];

  if (listingCode !== "L" && listingCode !== "U") {
    errors.push({
      field: "listingStatus",
      message: "Expected L (Listed) or U (Unlisted).",
    });
  }

  // Positions 2-6: Industry code
  const industryCode = normalized.slice(1, 6);

  if (!/^\d{5}$/.test(industryCode)) {
    errors.push({
      field: "industryCode",
      message: "Industry code must contain exactly five digits.",
    });
  }

  // Positions 7-8: State code
  const stateCode = normalized.slice(6, 8);
  const stateName = STATE_CODES[stateCode];
  // Validate state code structure
if (!/^[A-Z]{2}$/.test(stateCode)) {
  errors.push({
    field: "stateCode",
    message: "State code must contain two letters.",
  });
}

  // Positions 9-12: Incorporation year
  const yearText = normalized.slice(8, 12);
  const currentYear = new Date().getFullYear();
  const incorporationYear = Number(yearText);
if (!/^\d{4}$/.test(yearText)) {
  errors.push({
    field: "incorporationYear",
    message: "Incorporation year must contain four digits.",
  });
} else if (
  incorporationYear < 1850 ||
  incorporationYear > currentYear
) {
  errors.push({
    field: "incorporationYear",
    message: `Year must be between 1850 and ${currentYear}.`,
  });
}
  // Positions 13-15: Company type
  const companyTypeCode = normalized.slice(12, 15);
  const companyTypeName = COMPANY_TYPES[companyTypeCode] ?? null;
  // Validate company type structure
if (!/^[A-Z]{3}$/.test(companyTypeCode)) {
  errors.push({
    field: "companyType",
    message: "Company type must contain three letters.",
  });
}
  // Positions 16-21: ROC registration number
  const registrationNumber = normalized.slice(15, 21);

  if (!/^\d{6}$/.test(registrationNumber)) {
    errors.push({
      field: "registrationNumber",
      message: "Registration number must contain six digits.",
    });
  }

  // Structural errors take priority.
  if (errors.length > 0) {
    return result("invalid", "CIN format validation failed.");
  }

  const cinDetails: CINDetails = {
    listingStatus: listingCode === "L" ? "Listed" : "Unlisted",
    industryCode,
    stateCode,
    stateName: stateName ?? "Unknown state code",
    incorporationYear,
    companyTypeCode,
    companyTypeName,
    registrationNumber,
  };

  // Unknown dictionary values need review, not automatic rejection.
  if (!stateName || !companyTypeName) {
    if (!stateName) {
      errors.push({
        field: "stateCode",
        message: `State code ${stateCode} is not in the supported mapping.`,
      });
    }

    if (!companyTypeName) {
      errors.push({
        field: "companyType",
        message: `Company type ${companyTypeCode} is not in the supported mapping.`,
      });
    }

    return result(
      "review",
      "Structure is valid, but one or more codes need review.",
      cinDetails
    );
  }

  return result(
    "valid",
    "CIN structure is valid.",
    cinDetails
  );
}
 this is the approach for validator


 3}are this mappings actually industry based so are they correct according to the project filesure had mentioned