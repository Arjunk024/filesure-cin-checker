
import { ShieldCheck } from "lucide-react";

export default function Header() {
  return (
    <header className="h-16 border-b border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto h-full px-5 md:px-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-blue-950 p-2 rounded-lg">
            <ShieldCheck className="w-6 h-6 text-white" />
          </div>

          <div>
            <h1 className="font-bold text-xl tracking-tight text-slate-900">
              FileSure
            </h1>
            <p className="text-[10px] text-slate-500 tracking-widest">
              CORPORATE INTELLIGENCE
            </p>
          </div>
        </div>

        <div className="hidden sm:block text-sm text-slate-500">
          CIN & LLPIN Checker
        </div>
      </div>
    </header>
  );
}
 