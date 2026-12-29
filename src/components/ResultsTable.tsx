
import { useMemo, useState } from "react";
import { Download, Search, Copy } from "lucide-react";
import type { ValidationResult } from "../types";

interface Props {
  results: ValidationResult[];
  onExport: () => void;
}

export default function ResultsTable({
  results,
  onExport,
}: Props) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const duplicateCounts = useMemo(() => {
    const counts = new Map<string, number>();

    results.forEach(result => {
      const key = result.normalizedInput;

      counts.set(key, (counts.get(key) ?? 0) + 1);
    });

    return counts;
  }, [results]);

  const filteredResults = useMemo(() => {
    return results.filter(result => {
      const query = search.toLowerCase();

      const matchesSearch = [
        result.originalInput,
        result.normalizedInput,
        result.identifierType ?? "",
        result.message,
        ...result.errors.map(error => error.message),
      ].join(" ").toLowerCase().includes(query);

      const matchesFilter =
        filter === "all" ||
        (filter === "duplicates" &&
          (duplicateCounts.get(result.normalizedInput) ?? 0) > 1) ||
        result.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [results, search, filter, duplicateCounts]);

  if (results.length === 0) return null;

  const duplicateRows = results.filter(
    result => (duplicateCounts.get(result.normalizedInput) ?? 0) > 1
  ).length;

  return (
    <section className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">

      <div className="p-5 border-b border-slate-100 flex flex-wrap justify-between items-center gap-3">
        <div>
          <h2 className="font-semibold text-slate-900">
            Validation results
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Detailed breakdown of submitted identifiers.
          </p>
        </div>

        <button
          onClick={onExport}
          className="flex items-center gap-2 rounded-lg bg-blue-950 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-900"
        >
          <Download size={16} />
          Export CSV
        </button>
      </div>

      <div className="p-5 flex flex-col sm:flex-row gap-3">

        <div className="relative flex-1">
          <Search
            size={17}
            className="absolute left-3 top-3 text-slate-400"
          />

          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search identifiers or errors..."
            className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-500"
          />
        </div>

        <select
          value={filter}
          onChange={e => setFilter(e.target.value)}
          className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm bg-white outline-none focus:border-blue-500"
        >
          <option value="all">All results</option>
          <option value="valid">Valid</option>
          <option value="invalid">Invalid</option>
          <option value="review">Needs review</option>
          <option value="duplicates">Duplicates</option>
        </select>
      </div>

      {duplicateRows > 0 && (
        <div className="mx-5 mb-4 rounded-lg bg-amber-50 border border-amber-200 p-3 flex items-center gap-2 text-sm text-amber-800">
          <Copy size={17} />
          {duplicateRows} entries belong to duplicate identifier groups.
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">

          <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
            <tr>
              <th className="px-5 py-4">Identifier</th>
              <th className="px-5 py-4">Type</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Decoded information / Issue</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {filteredResults.map((result, index) => {
              const isDuplicate =
                (duplicateCounts.get(result.normalizedInput) ?? 0) > 1;

              return (
                <tr
                  key={`${result.normalizedInput}-${index}`}
                  className="hover:bg-slate-50"
                >
                  <td className="px-5 py-4">
                    <p className="font-mono text-xs whitespace-nowrap text-slate-800">
                      {result.originalInput}
                    </p>

                    {isDuplicate && (
                      <span className="inline-block mt-2 rounded-full bg-amber-50 text-amber-700 px-2 py-1 text-[10px] font-semibold">
                        Duplicate
                      </span>
                    )}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {result.identifierType ?? "Unknown"}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        result.status === "valid"
                          ? "bg-emerald-50 text-emerald-700"
                          : result.status === "invalid"
                          ? "bg-red-50 text-red-700"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {result.status === "valid"
                        ? "Valid format"
                        : result.status === "invalid"
                        ? "Invalid"
                        : "Needs review"}
                    </span>
                  </td>

                  <td className="px-5 py-4 min-w-64">

                    {result.cinDetails && (
                      <div className="space-y-1 text-xs text-slate-600">
                        <p>
                          {result.cinDetails.listingStatus} ·{" "}
                          {result.cinDetails.stateName}
                        </p>

                        <p>
                          Year: {result.cinDetails.incorporationYear}
                        </p>

                        <p>
                          {result.cinDetails.companyTypeName ??
                            `Company type: ${result.cinDetails.companyTypeCode}`}
                        </p>

                        <p>
                          Industry code: {result.cinDetails.industryCode}
                        </p>
                      </div>
                    )}

                    {result.llpDetails && (
                      <p className="text-xs text-slate-600">
                        LLPIN: {result.llpDetails.llpin}
                      </p>
                    )}

                    {result.errors.length > 0 && (
                      <ul className="space-y-1 text-xs text-red-600">
                        {result.errors.map((error, i) => (
                          <li key={i}>{error.message}</li>
                        ))}
                      </ul>
                    )}

                    {result.status === "valid" && (
                      <p className="text-xs text-emerald-700 mt-1">
                        {result.message}
                      </p>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {filteredResults.length === 0 && (
          <div className="p-10 text-center">
            <p className="font-medium text-slate-700">
              No matching results found.
            </p>
            <p className="text-sm text-slate-500 mt-1">
              Try changing your search or filter.
            </p>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-slate-100 text-xs text-slate-500">
        Showing {filteredResults.length} of {results.length} identifiers.
        Duplicate detection does not imply invalid registration.
      </div>

    </section>
  );
}
