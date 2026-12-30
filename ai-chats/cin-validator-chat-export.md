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
 contain four digits.",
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
 is this the one we have implemented and also give me the correct code as the terminal is showing some error ...


 ##AI CHATS

 1}I am developing the CIN validation engine for my FileSure – CIN & LLPIN Checker project using TypeScript.

 2}My main implementation file is src/utils/cinValidator.ts, and I use shared interfaces from src/types/index.ts and reference mappings from src/data/cinMappings.ts.

Review and improve my CIN validator based on these requirements:
Validate the 21-character CIN structure.
Normalize lowercase input and surrounding whitespace.
Validate listing status (L/U).

3}Validate the five-digit industry code format.
Validate the two-character state code using STATE_CODES.
Validate the four-digit incorporation year and reject future years.
Validate the three-character company type code using COMPANY_TYPES.

4}Return clear, field-specific validation errors.
Distinguish invalid formats from unknown reference codes using valid, invalid, and review statuses.
Preserve the existing ValidationResult and CINDetails interfaces.
Handle edge cases without crashing.

5}give the cin validator code to implement in the ,odule 

6}many snapshots were added 