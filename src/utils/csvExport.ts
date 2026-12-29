
import type { ValidationResult } from "../types";

function escapeCSV(value: unknown): string {
  let text = String(value ?? "");

  // Protect spreadsheet users against formula injection.
  if (/^[\s]*[=+\-@\t\r]/.test(text)) {
    text = `'${text}`;
  }

  return `"${text.replace(/"/g, '""')}"`;
}

export function exportResultsToCSV(
  results: ValidationResult[]
) {
  const headers = [
    "Original Identifier",
    "Normalized Identifier",
    "Identifier Type",
    "Validation Status",
    "Listing Status",
    "Industry Code",
    "State Code",
    "State",
    "Incorporation Year",
    "Company Type Code",
    "Company Type",
    "Registration Number",
    "LLPIN",
    "Errors",
    "Validation Message",
  ];

  const rows = results.map(result => {
    const cin = result.cinDetails;

    return [
      result.originalInput,
      result.normalizedInput,
      result.identifierType,
      result.status,
      cin?.listingStatus,
      cin?.industryCode,
      cin?.stateCode,
      cin?.stateName,
      cin?.incorporationYear,
      cin?.companyTypeCode,
      cin?.companyTypeName,
      cin?.registrationNumber,
      result.llpDetails?.llpin,
      result.errors.map(e => e.message).join("; "),
      result.message,
    ];
  });

  const csv = [
    headers,
    ...rows,
  ]
    .map(row => row.map(escapeCSV).join(","))
    .join("\r\n");

  const blob = new Blob(
    ["\uFEFF", csv],
    { type: "text/csv;charset=utf-8;" }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "filesure-validation-results.csv";

  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
}
