import { ImplementationStatus, isTodoText } from "@/types/project";
import { CheckCircle2, FlaskConical, Rocket, Clock } from "lucide-react";
import { StoryPlaceholder } from "./StoryPlaceholder";

export const ImplementationStatusMatrix = ({
  status,
}: {
  status: ImplementationStatus;
}) => {
  const buckets = [
    {
      title: "Implemented & Working",
      icon: CheckCircle2,
      color: "text-emerald-600 dark:text-emerald-400",
      items: status.implemented,
    },
    {
      title: "Verification & Testing",
      icon: FlaskConical,
      color: "text-secondary",
      items: status.tested,
    },
    {
      title: "Deployment Status",
      icon: Rocket,
      color: "text-primary",
      items: status.deployed,
    },
    {
      title: "Limitations & Planned Work",
      icon: Clock,
      color: "text-amber-600 dark:text-amber-400",
      items: status.limitationsAndPlanned,
    },
  ];

  return (
    <div className="grid sm:grid-cols-2 gap-4">
      {buckets.map((bucket) => {
        if (!bucket.items || bucket.items.length === 0) return null;
        const Icon = bucket.icon;
        return (
          <div
            key={bucket.title}
            className="rounded-xl border border-border/80 bg-card/60 p-4 space-y-2.5"
          >
            <h3 className={`inline-flex items-center gap-1.5 text-sm font-bold ${bucket.color}`}>
              <Icon className="w-4 h-4 shrink-0" />
              <span>{bucket.title}</span>
            </h3>
            <div className="space-y-2">
              {bucket.items.map((item, idx) =>
                isTodoText(item) ? (
                  <StoryPlaceholder key={idx} text={item} />
                ) : (
                  <p key={idx} className="text-xs sm:text-sm leading-relaxed text-foreground/85">
                    • {item}
                  </p>
                )
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
