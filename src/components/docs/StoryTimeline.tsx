import { JourneyStage } from "@/types/project";
import { CheckCircle2, GitCommitHorizontal } from "lucide-react";

export const StoryTimeline = ({ stages }: { stages: JourneyStage[] }) => {
  if (!stages || stages.length === 0) return null;

  return (
    <ol className="relative space-y-5 pl-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-px before:bg-border">
      {stages.map((stage, idx) => (
        <li key={idx} className="relative">
          <span
            aria-hidden="true"
            className="absolute -left-[21px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-primary bg-background"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          </span>

          <div className="rounded-xl border border-border/70 bg-card/60 p-4 space-y-2.5">
            <h3 className="text-base font-bold text-foreground">{stage.stage}</h3>
            <p className="text-sm leading-relaxed text-foreground/85">{stage.summary}</p>

            <div className="rounded-lg bg-muted/50 px-3 py-2 text-xs sm:text-sm leading-relaxed">
              <span className="inline-flex items-center gap-1.5 font-semibold text-primary mr-1.5">
                <GitCommitHorizontal className="w-3.5 h-3.5 shrink-0" />
                Key Decision:
              </span>
              <span className="text-foreground/90">{stage.keyDecision}</span>
            </div>

            {stage.outcome && (
              <p className="inline-flex items-start gap-1.5 text-xs sm:text-sm font-medium text-secondary">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{stage.outcome}</span>
              </p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
};
