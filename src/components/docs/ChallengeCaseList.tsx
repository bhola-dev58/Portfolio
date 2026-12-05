import { ChallengeCase } from "@/types/project";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { AlertTriangle, Search, Wrench, CheckCircle2, Lightbulb } from "lucide-react";

export const ChallengeCaseList = ({ challenges }: { challenges: ChallengeCase[] }) => {
  if (!challenges || challenges.length === 0) return null;

  return (
    <Accordion
      type="multiple"
      defaultValue={["challenge-0"]}
      className="space-y-3"
    >
      {challenges.map((item, idx) => (
        <AccordionItem
          key={idx}
          value={`challenge-${idx}`}
          className="rounded-xl border border-border/80 bg-card/70 px-4 sm:px-5"
        >
          <AccordionTrigger className="hover:no-underline py-4 text-left">
            <div className="space-y-1 pr-3">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-primary">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                Challenge #{idx + 1}
              </span>
              <h3 className="text-base sm:text-lg font-bold text-foreground leading-snug">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm font-normal text-muted-foreground line-clamp-2">
                {item.problem}
              </p>
            </div>
          </AccordionTrigger>

          <AccordionContent className="pb-5 pt-1 space-y-4 text-sm leading-relaxed">
            <div className="grid sm:grid-cols-2 gap-3">
              <div className="rounded-lg bg-muted/40 p-3 space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-foreground">
                  1. Why It Was Difficult
                </p>
                <p className="text-foreground/85">{item.whyDifficult}</p>
              </div>
              <div className="rounded-lg bg-muted/40 p-3 space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-foreground">
                  2. Initial Attempt & Outcome
                </p>
                <p className="text-foreground/85">
                  {item.initialAttempt}
                  {item.failedOutcome ? ` Outcome: ${item.failedOutcome}` : ""}
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-border/60 bg-background/50 p-3.5 space-y-1.5">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-secondary">
                <Search className="w-3.5 h-3.5 shrink-0" />
                3. Root-Cause Investigation
              </p>
              <p className="text-foreground/90">{item.rootCauseInvestigation}</p>
              {item.alternativesConsidered && item.alternativesConsidered.length > 0 && (
                <p className="text-xs text-muted-foreground pt-1">
                  <strong className="text-foreground">Alternatives weighed:</strong>{" "}
                  {item.alternativesConsidered.join(" · ")}
                </p>
              )}
              {item.resourcesConsulted && item.resourcesConsulted.length > 0 && (
                <p className="text-xs text-muted-foreground">
                  <strong className="text-foreground">Resources consulted:</strong>{" "}
                  {item.resourcesConsulted.join(" · ")}
                </p>
              )}
            </div>

            <div className="rounded-lg border border-primary/30 bg-primary/5 p-3.5 space-y-1.5">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary">
                <Wrench className="w-3.5 h-3.5 shrink-0" />
                4. Implemented Solution
              </p>
              <p className="text-foreground/95">{item.solution}</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div className="rounded-lg border border-border/60 p-3 space-y-1">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  5. Verification
                </p>
                <p className="text-foreground/85">{item.verification}</p>
              </div>
              <div className="rounded-lg border border-border/60 p-3 space-y-1">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-secondary">
                  <Lightbulb className="w-3.5 h-3.5 shrink-0" />
                  6. Engineering Lesson
                </p>
                <p className="text-foreground/85">{item.learned}</p>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
};
