
import {
  FileCheck,
  RotateCcw,
  Sparkles,
  LoaderCircle,
  ClipboardList,
} from "lucide-react";

interface InputPanelProps {
  value: string;
  onChange: (value: string) => void;
  onValidate: () => void;
  onExample: () => void;
  onClear: () => void;
  disabled: boolean;
  isLoading: boolean;
}

export default function InputPanel({
  value,
  onChange,
  onValidate,
  onExample,
  onClear,
  disabled,
 isLoading,
}: InputPanelProps) {
  const count = value.split(/\r?\n/).filter((line) => line.trim()).length;
  const isOverLimit = count > 500;

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      <div className="border-b border-slate-100 px-5 py-5 md:px-7">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-800">
                <ClipboardList size={19} />
              </div>
              <h2 className="text-lg font-semibold text-slate-900">
                Enter identification numbers
              </h2>
            </div>

            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              Paste CINs and LLPINs below, with one identifier per line.
            </p>
          </div>

          <button
            type="button"
            onClick={onExample}
            disabled={disabled}
            className="inline-flex items-center gap-2 rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-sm font-medium text-blue-800 transition hover:border-blue-200 hover:bg-blue-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Sparkles size={15} />
            Load examples
          </button>
        </div>
      </div>

      <div className="p-5 md:p-7">
        <label
          htmlFor="identifier-input"
          className="mb-2 block text-sm font-medium text-slate-700"
        >
          Identification numbers
        </label>

        <textarea
          id="identifier-input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={
            "L17110MH1973PLC019786\nU74140DL2020PTC123456\nAAA-1234"
          }
          rows={7}
          maxLength={100000}
          disabled={disabled}
          aria-describedby="input-help input-count"
          className="w-full min-h-40 resize-y rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-sm leading-7 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50 disabled:cursor-not-allowed disabled:opacity-60"
        />

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <p id="input-help" className="text-xs text-slate-500">
            Supports CIN and LLPIN formats · Maximum 500 identifiers per batch
          </p>

          <div className="flex items-center gap-4">
            <span
              id="input-count"
              className={`text-xs font-medium ${
                isOverLimit ? "text-red-600" : "text-slate-500"
              }`}
              aria-live="polite"
            >
              {count}/500 identifiers
            </span>

            <button
              type="button"
              onClick={onClear}
              disabled={disabled || count === 0}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <RotateCcw size={13} />
              Clear all
            </button>
          </div>
        </div>

        {isOverLimit && (
          <p className="mt-3 text-xs font-medium text-red-600" role="alert">
            You have exceeded the 500 identifier limit. Remove some entries
            before validating.
          </p>
        )}

        <div className="mt-6 flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-relaxed text-slate-500">
            Your entries are processed in this browser session.
          </p>
<button
  type="button"
  onClick={onValidate}
  disabled={disabled || isLoading || count === 0 || isOverLimit}
  aria-busy={isLoading}
  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-950 px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
>
  {isLoading ? (
    <>
      <LoaderCircle size={17} className="animate-spin" />
      Validating...
    </>
  ) : (
    <>
      <FileCheck size={17} />
      Validate identifiers
    </>
  )}
</button>
        </div>
      </div>
    </section>
  );
}
