
# FileSure — CIN & LLPIN Checker

A bulk Indian Corporate Identification Number (CIN) and Limited Liability Partnership Identification Number (LLPIN) format validation and decoding tool.

## Overview

FileSure helps users validate multiple CINs and LLPINs in one batch. It checks identifier structures, identifies formatting errors, decodes supported CIN fields, detects duplicate entries, and exports validation results as a CSV file.

## Features

- Bulk input of up to 500 identifiers.
- CIN and LLPIN format validation.
- Clear field-specific validation errors.
- CIN decoding:
  - Listed / Unlisted indicator
  - Industry code
  - State code and state name
  - Incorporation year
  - Company type code and mapped description
  - Registration number
- Duplicate identifier detection.
- Search and filter validation results.
- Summary cards for valid, invalid and review results.
- CSV export.
- Responsive interface.
- Automated validation tests.

## Technology Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Lucide React
- Vitest

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

    git clone https://github.com/ArjunK024/filesure-cin-checker.git

Navigate into the project:

    cd filesure-cin-checker

Install dependencies:

    npm install

Start the development server:

    npm run dev

Open the local URL displayed in your terminal.

## Testing

Run the automated tests:

    npm run test

Build the production application:

    npm run build

Preview the production build:

    npm run preview

## Validation Scope and Limitations

FileSure performs local identifier format validation and structural decoding using its configured mappings.

A structurally valid identifier does not establish that a company or LLP exists, is currently active, or has a particular live MCA registration status.

This application does not perform live MCA database verification.

## Project Structure

    src/
    ├── components/
    ├── data/
    ├── types/
    ├── utils/
    ├── App.tsx
    ├── index.css
    └── main.tsx

## Author

Arjun Kubade

GitHub: https://github.com/ArjunK024

## License

Created as a take-home project for evaluation.
