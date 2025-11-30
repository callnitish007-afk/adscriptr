import { Card } from "@/components/ui/card";
import { FileText, ArrowRight, Check } from "lucide-react";

interface LineByLineItem {
  section: string;
  analysis: string;
  mental_model: string;
  rewrite: string;
}

interface LineByLineCardProps {
  items: LineByLineItem[];
}

function isWorksAsIs(rewrite: string): boolean {
  const lower = rewrite.toLowerCase();
  return lower.includes("works as-is") || 
         lower.includes("works as is") || 
         lower.includes("no changes needed") ||
         lower.includes("keep as-is") ||
         lower.includes("keep as is") ||
         lower === "n/a" ||
         lower === "none";
}

export default function LineByLineCard({ items }: LineByLineCardProps) {
  return (
    <Card className="p-6">
      <div className="flex items-center gap-3 mb-6">
        <FileText className="h-5 w-5 text-primary" />
        <h3 className="font-display text-xl font-semibold">Sections That Need Work</h3>
      </div>
      <div className="space-y-6">
        {items.map((item, index) => {
          const worksAsIs = isWorksAsIs(item.rewrite);
          
          return (
            <div 
              key={index} 
              className={`rounded-lg border p-4 space-y-4 ${
                worksAsIs ? 'bg-chart-2/5 border-chart-2/20' : 'bg-background'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                    Original
                  </span>
                  {worksAsIs && (
                    <span className="flex items-center gap-1 text-xs font-medium text-chart-2">
                      <Check className="h-3 w-3" />
                      Works well
                    </span>
                  )}
                </div>
                <p className="text-sm bg-muted/50 p-3 rounded-md italic">"{item.section}"</p>
              </div>
              
              <div className="space-y-2">
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                  Analysis
                </span>
                <p className="text-sm">{item.analysis}</p>
                <span className="inline-block text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-md">
                  {item.mental_model}
                </span>
              </div>
              
              {!worksAsIs && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <ArrowRight className="h-4 w-4 text-chart-2" />
                    <span className="text-xs font-medium text-chart-2 uppercase tracking-wide">
                      Suggested Fix
                    </span>
                  </div>
                  <p className="text-sm bg-chart-2/5 p-3 rounded-md border border-chart-2/20">
                    "{item.rewrite}"
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Card>
  );
}
