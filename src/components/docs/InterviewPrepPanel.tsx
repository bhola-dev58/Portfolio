import { InterviewPrep } from "@/types/project";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Mic, MessageSquareCode } from "lucide-react";

export const InterviewPrepPanel = ({ prep }: { prep: InterviewPrep }) => {
  if (!prep) return null;

  return (
    <div className="space-y-6">
      {(prep.pitch30s || prep.story2m || prep.deepDive5m) && (
        <div className="rounded-xl border border-border/80 bg-card/70 p-4 sm:p-5 space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-foreground">
            <Mic className="w-4 h-4 text-primary" />
            <span>Timed Pitch Formats</span>
          </div>

          <Tabs defaultValue="pitch30s" className="w-full">
            <TabsList className="grid w-full grid-cols-3 h-auto">
              <TabsTrigger value="pitch30s" className="text-xs sm:text-sm py-1.5">
                30-Sec Intro
              </TabsTrigger>
              <TabsTrigger value="story2m" className="text-xs sm:text-sm py-1.5">
                2-Min Story
              </TabsTrigger>
              <TabsTrigger value="deep5m" className="text-xs sm:text-sm py-1.5">
                5-Min Deep Dive
              </TabsTrigger>
            </TabsList>

            {prep.pitch30s && (
              <TabsContent value="pitch30s" className="pt-3 text-sm leading-7 text-foreground/90">
                {prep.pitch30s}
              </TabsContent>
            )}
            {prep.story2m && (
              <TabsContent value="story2m" className="pt-3 text-sm leading-7 text-foreground/90">
                {prep.story2m}
              </TabsContent>
            )}
            {prep.deepDive5m && (
              <TabsContent value="deep5m" className="pt-3 text-sm leading-7 text-foreground/90">
                {prep.deepDive5m}
              </TabsContent>
            )}
          </Tabs>
        </div>
      )}

      {prep.qa && prep.qa.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-foreground">
            <MessageSquareCode className="w-4 h-4 text-secondary" />
            <span>Interview Q&amp;A Practice ({prep.qa.length} Questions)</span>
          </div>

          <Accordion type="multiple" className="space-y-2.5">
            {prep.qa.map((item, idx) => (
              <AccordionItem
                key={idx}
                value={`qa-${idx}`}
                className="rounded-xl border border-border/80 bg-card/60 px-4"
              >
                <AccordionTrigger className="hover:no-underline py-3.5 text-left">
                  <div className="flex flex-col items-start gap-1.5 pr-3">
                    <Badge
                      variant="outline"
                      className="text-[10px] font-semibold border-secondary/40 text-secondary"
                    >
                      {item.category}
                    </Badge>
                    <span className="text-sm font-semibold text-foreground leading-snug">
                      {item.question}
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-4 text-sm leading-7 text-foreground/85">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      )}
    </div>
  );
};
