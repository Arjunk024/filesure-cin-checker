
import { validateCIN } from "./cinValidator";
import { validateLLPIN } from "./llpinValidator";
import type { ValidationResult } from "../types";

export function validateIdentifier(
  input: string
): ValidationResult {
  const normalized = input.trim().toUpperCase();

  // Recognize an LLPIN candidate.
  if (
    normalized.includes("-") ||
    normalized.length === 8 ||
    (normalized.length === 7 && /^[A-Z]/.test(normalized))
  ) {
    return validateLLPIN(input);
  }

  // A 21-character identifier or one beginning
  // with a possible CIN listing character is a CIN candidate.
  if (
    normalized.length === 21 ||
    /^[LU]/.test(normalized)
  ) {
    return validateCIN(input);
  }

  return {
    originalInput: input,
    normalizedInput: normalized,
    identifierType: null,
    status: "invalid",
    errors: [
      {
        field: "identifierType",
        message: "Not recognized as a CIN or LLPIN.",
      },
    ],
    message: "Unsupported identifier format.",
  };
}
