import { Card } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";

interface CriticalIssue {
  issue: string;
  why_broken: string;
  principle_violated: string;
  performance_impact: string;
}

interface IssuesCardProps {
  items: CriticalIssue[];
}

export default function IssuesCard({ items }: IssuesCardProps) {
  return (
    <Card className="p-6">
      <div className="flex items-center gap-3 mb-6">
        <AlertCircle className="h-5 w-5 text-chart-1" />
        <h3 className="font-display text-xl font-semibold">Critical Issues</h3>
      </div>
      <div className="space-y-4">
        {items.map((item, index) => (
          <div 
            key={index} 
            className="rounded-lg border bg-background p-4"
          >
            <div className="flex items-start gap-3">
              <span className="text-chart-1 mt-0.5">&#10007;</span>
              <div className="space-y-2">
                <h4 className="font-semibold">{item.issue}</h4>
                <p className="text-sm text-muted-foreground">{item.why_broken}</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  <span className="inline-block text-xs bg-chart-1/10 text-chart-1 px-2 py-0.5 rounded-md">
                    {item.principle_violated}
                  </span>
                  <span className="inline-block text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-md">
                    Impact: {item.performance_impact}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
