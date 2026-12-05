import { FileEdit } from "lucide-react";

interface StoryPlaceholderProps {
  text: string;
  label?: string;
}

export const StoryPlaceholder = ({ text, label }: StoryPlaceholderProps) => {
  const cleanText = text.replace(/^\[TODO:\s*/i, "").replace(/\]$/, "").trim();

  return (
    <div className="rounded-xl border border-dashed border-amber-500/40 bg-amber-500/5 px-4 py-3 text-sm text-foreground/85">
      <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-1">
        <FileEdit className="w-3.5 h-3.5 shrink-0" />
        <span>{label || "Needs Personal Note (Unverified / Not Documented)"}</span>
      </p>
      <p className="text-sm leading-relaxed text-muted-foreground">{cleanText}</p>
    </div>
  );
};
