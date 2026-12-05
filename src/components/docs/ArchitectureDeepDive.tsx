import { ArchitectureDeepDive as ArchitectureDeepDiveType } from "@/types/project";
import { ArrowRight, ShieldCheck, Gauge, Database } from "lucide-react";

export const ArchitectureDeepDive = ({
  data,
}: {
  data: ArchitectureDeepDiveType;
}) => {
  return (
    <div className="space-y-6">
      {data.overview && (
        <p className="text-base leading-7 text-foreground/90">{data.overview}</p>
      )}

      {data.workflowSteps && data.workflowSteps.length > 0 && (
        <div className="rounded-xl border border-border bg-muted/25 p-4 space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
            Request & Data Flow
          </h3>
          <ol className="space-y-2">
            {data.workflowSteps.map((step, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-[11px] font-bold text-primary">
                  {idx + 1}
                </span>
                <span className="text-foreground/90 flex-1">{step}</span>
                {idx < data.workflowSteps!.length - 1 && (
                  <ArrowRight className="w-3.5 h-3.5 text-muted-foreground hidden sm:inline shrink-0 mt-1" />
                )}
              </li>
            ))}
          </ol>
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        {data.databaseDesign && data.databaseDesign.length > 0 && (
          <div className="rounded-xl border border-border/80 bg-card/60 p-4 space-y-2">
            <h3 className="inline-flex items-center gap-1.5 text-sm font-bold text-foreground">
              <Database className="w-4 h-4 text-secondary" />
              Database & Schema Design
            </h3>
            <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-foreground/85">
              {data.databaseDesign.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {data.securityConsiderations && data.securityConsiderations.length > 0 && (
          <div className="rounded-xl border border-border/80 bg-card/60 p-4 space-y-2">
            <h3 className="inline-flex items-center gap-1.5 text-sm font-bold text-foreground">
              <ShieldCheck className="w-4 h-4 text-primary" />
              Security Hardening
            </h3>
            <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-foreground/85">
              {data.securityConsiderations.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {data.performanceConsiderations && data.performanceConsiderations.length > 0 && (
          <div className="rounded-xl border border-border/80 bg-card/60 p-4 space-y-2 sm:col-span-2">
            <h3 className="inline-flex items-center gap-1.5 text-sm font-bold text-foreground">
              <Gauge className="w-4 h-4 text-secondary" />
              Performance Engineering
            </h3>
            <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-foreground/85">
              {data.performanceConsiderations.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {data.codeSnippet && (
        <div className="space-y-2">
          <p className="text-xs font-semibold text-muted-foreground">
            {data.codeSnippet.title}
          </p>
          <pre className="overflow-x-auto rounded-lg border border-border bg-muted/40 p-4 text-xs font-mono text-foreground">
            <code>{data.codeSnippet.code}</code>
          </pre>
        </div>
      )}
    </div>
  );
};
