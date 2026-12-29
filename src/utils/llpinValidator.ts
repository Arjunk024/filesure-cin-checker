
import type { ValidationResult } from "../types";

export function validateLLPIN(input: string): ValidationResult {
  const normalized = input.trim().toUpperCase();
  const errors: ValidationResult["errors"] = [];

  if (!normalized) {
    errors.push({
      field: "input",
      message: "Please enter an LLPIN.",
    });

    return {
      originalInput: input,
      normalizedInput: normalized,
      identifierType: "LLPIN",
      status: "invalid",
      errors,
      message: "Empty identifier.",
    };
  }

  if (/\s/.test(normalized)) {
    errors.push({
      field: "input",
      message: "Internal spaces are not allowed.",
    });
  } else if (!/^[A-Z]{3}-\d{4}$/.test(normalized)) {
    errors.push({
      field: "format",
      message: "Expected LLPIN format: AAA-1234.",
    });
  }

  if (errors.length > 0) {
    return {
      originalInput: input,
      normalizedInput: normalized,
      identifierType: "LLPIN",
      status: "invalid",
      errors,
      message: "LLPIN format validation failed.",
    };
  }

  return {
    originalInput: input,
    normalizedInput: normalized,
    identifierType: "LLPIN",
    status: "valid",
    errors: [],
    llpDetails: {
      llpin: normalized,
    },
    message: "LLPIN structure is valid.",
  };
}
