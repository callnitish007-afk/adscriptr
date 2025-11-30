import { Card } from "@/components/ui/card";
import { FileText, ArrowRight } from "lucide-react";

interface LineByLineItem {
  section: string;
  analysis: string;
  mental_model: string;
  rewrite: string;
}

interface LineByLineCardProps {
  items: LineByLineItem[];
}

export default function LineByLineCard({ items }: LineByLineCardProps) {
  return (
    <Card className="p-6">
      <div className="flex items-center gap-3 mb-6">
        <FileText className="h-5 w-5 text-primary" />
        <h3 className="font-display text-xl font-semibold">Line-by-Line Breakdown</h3>
      </div>
      <div className="space-y-6">
        {items.map((item, index) => (
          <div 
            key={index} 
            className="rounded-lg border bg-background p-4 space-y-4"
          >
            <div className="space-y-2">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                Original
              </span>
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
            
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <ArrowRight className="h-4 w-4 text-chart-2" />
                <span className="text-xs font-medium text-chart-2 uppercase tracking-wide">
                  Rewrite
                </span>
              </div>
              <p className="text-sm bg-chart-2/5 p-3 rounded-md border border-chart-2/20">
                "{item.rewrite}"
              </p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
