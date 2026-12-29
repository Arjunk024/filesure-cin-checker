
import { CheckCircle2, XCircle, FileSearch, AlertCircle } from "lucide-react";
import type { ValidationResult } from "../types";

interface Props {
  results: ValidationResult[];
}

export default function SummaryCards({ results }: Props) {
  const valid = results.filter(r => r.status === "valid").length;
  const invalid = results.filter(r => r.status === "invalid").length;
  const review = results.filter(r => r.status === "review").length;

  const cards = [
    {
      label: "Total processed",
      value: results.length,
      icon: FileSearch,
      color: "text-blue-700",
      bg: "bg-blue-50",
    },
    {
      label: "Valid format",
      value: valid,
      icon: CheckCircle2,
      color: "text-emerald-700",
      bg: "bg-emerald-50",
    },
    {
      label: "Invalid format",
      value: invalid,
      icon: XCircle,
      color: "text-red-700",
      bg: "bg-red-50",
    },
    {
      label: "Needs review",
      value: review,
      icon: AlertCircle,
      color: "text-amber-700",
      bg: "bg-amber-50",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map(card => {
        const Icon = card.icon;

        return (
          <div
            key={card.label}
            className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm"
          >
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-500">
                {card.label}
              </span>

              <div className={`${card.bg} ${card.color} p-2 rounded-lg`}>
                <Icon size={19} />
              </div>
            </div>

            <p className="text-3xl font-bold text-slate-900 mt-4">
              {card.value}
            </p>
          </div>
        );
      })}
    </div>
  );
}
