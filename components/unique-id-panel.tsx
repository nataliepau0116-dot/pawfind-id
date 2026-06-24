import { KeyRound, RotateCw } from "lucide-react";

type UniqueIdPanelProps = {
  code: string;
  helperText: string;
  compact?: boolean;
};

export function UniqueIdPanel({ code, helperText, compact = false }: UniqueIdPanelProps) {
  return (
    <div className={compact ? "rounded-lg bg-mist px-3 py-3" : "rounded-lg bg-mist p-4"}>
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-ink text-white">
            <KeyRound size={18} aria-hidden />
          </span>
          <div>
            <p className="text-xs font-black uppercase text-ink/45">Unique ID</p>
            <p className={compact ? "font-mono text-2xl font-black text-ink" : "font-mono text-4xl font-black text-ink"}>{code}</p>
          </div>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-teal">
          <RotateCw size={14} aria-hidden />
          5 min
        </span>
      </div>
      <p className="mt-3 text-sm leading-6 text-ink/62">{helperText}</p>
    </div>
  );
}
