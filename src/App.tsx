
import { useState } from "react";
import { Database } from "lucide-react";
import { exportResultsToCSV } from "./utils/csvExport";
import Header from "./components/Header";
import InputPanel from "./components/InputPanel";
import SummaryCards from "./components/SummaryCards";
import ResultsTable from "./components/ResultsTable";
import { validateIdentifier } from "./utils/identifierValidator";
import type { ValidationResult } from "./types";

function App() {
  const [input, setInput] = useState("");
  const [results, setResults] = useState<ValidationResult[]>([]);
  const [notice, setNotice] = useState("");
  const [isValidating, setIsValidating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [loadingMessage, setLoadingMessage] = useState("");

  const handleValidate = async () => {
    if (isValidating) return;

    const entries = input
      .split(/\r?\n/)
      .filter((line) => line.trim() !== "");

    if (entries.length > 500) {
      setNotice("You can validate a maximum of 500 identifiers at a time.");
      return;
    }

    if (entries.length === 0) {
      setNotice("Please enter at least one identifier.");
      return;
    }

    setNotice("");
    setIsValidating(true);
    setProgress(0);

    try {
      const stages = [
        { progress: 20, message: "Reading submitted identifiers..." },
        { progress: 45, message: "Checking CIN / LLPIN structure..." },
        { progress: 75, message: "Decoding company information..." },
        { progress: 100, message: "Preparing validation results..." },
      ];

      for (const stage of stages) {
        setProgress(stage.progress);
        setLoadingMessage(stage.message);

        await new Promise<void>((resolve) =>
          setTimeout(resolve, 900)
        );
      }

      const validatedResults = entries.map(validateIdentifier);
      setResults(validatedResults);
    } catch {
      setNotice("Something went wrong while validating. Please try again.");
    } finally {
      setIsValidating(false);
      setProgress(0);
      setLoadingMessage("");
    }
  };

  const handleExample = () => {
    if (isValidating) return;

    setInput(
      [
        "L17110MH1973PLC019786",
        "U74140DL2020PTC123456",
        "AAA-1234",
        "ABC-12",
        "X17110MH1973PLC019786",
      ].join("\n")
    );

    setResults([]);
    setNotice("");
  };

  const handleClear = () => {
    if (isValidating) return;

    setInput("");
    setResults([]);
    setNotice("");
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-12 lg:px-8">
        <section className="mb-9 md:mb-11">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5">
            <span className="h-2 w-2 rounded-full bg-blue-600" />
            <span className="text-xs font-semibold uppercase tracking-wide text-blue-800">
              Corporate identification tools
            </span>
          </div>

          <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            Decode company identities.
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
            Validate and decode Indian Corporate Identification Numbers and
            LLP Identification Numbers in seconds. Process up to 500
            identifiers in one batch.
          </p>
        </section>

        <div className="space-y-7">
          <InputPanel
            value={input}
            onChange={setInput}
            onValidate={handleValidate}
            onExample={handleExample}
            onClear={handleClear}
            disabled={isValidating}
            isLoading={isValidating}
          />

          {isValidating && (
            <div
              role="status"
              aria-live="polite"
              className="space-y-5 rounded-2xl border border-blue-100 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                  <Database size={23} className="animate-pulse" />
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900">
                    Processing identifiers
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Please wait while FileSure checks your submitted formats.
                  </p>
                </div>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-blue-700 transition-all duration-700 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-blue-600" />
                  <p className="text-sm font-medium text-blue-800">
                    {loadingMessage}
                  </p>
                </div>

                <span className="text-sm font-semibold tabular-nums text-slate-600">
                  {progress}%
                </span>
              </div>
            </div>
          )}

          {notice && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900"
            >
              <span className="font-bold">!</span>
              <p>{notice}</p>
            </div>
          )}

          {results.length > 0 && (
            <div className="space-y-7">
              <SummaryCards results={results} />
              <ResultsTable
                results={results}
                onExport={() => exportResultsToCSV(results)}
              />
            </div>
          )}

          {results.length === 0 && !notice && !isValidating && (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white/70 px-5 py-8 text-center">
              <p className="text-sm font-medium text-slate-700">
                Your validation results will appear here.
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Enter your identifiers above and select Validate identifiers.
              </p>
            </div>
          )}
        </div>

        <footer className="mt-12 border-t border-slate-200 pt-6 text-center">
          <p className="text-xs font-medium text-slate-500">
            FileSure CIN &amp; LLPIN Checker
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Format validation only · No MCA registration verification
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;
  