import { Card } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

interface ImprovementsListProps {
  improvements: string[];
}

export default function ImprovementsList({ improvements }: ImprovementsListProps) {
  return (
    <Card className="p-6">
      <h3 className="font-display text-xl font-semibold mb-6">Script Improvements</h3>
      <div className="space-y-3">
        {improvements.map((improvement, index) => (
          <div 
            key={index} 
            className="flex items-start gap-3 rounded-lg border bg-background p-4"
          >
            <CheckCircle2 className="h-5 w-5 text-chart-2 shrink-0 mt-0.5" />
            <p className="text-sm">{improvement}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
