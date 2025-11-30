import { Card } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

interface WorkingItem {
  element: string;
  why_it_works: string;
  principle: string;
}

interface WorkingCardProps {
  items: WorkingItem[];
}

export default function WorkingCard({ items }: WorkingCardProps) {
  return (
    <Card className="p-6">
      <div className="flex items-center gap-3 mb-6">
        <CheckCircle2 className="h-5 w-5 text-chart-2" />
        <h3 className="font-display text-xl font-semibold">What's Working</h3>
      </div>
      <div className="space-y-4">
        {items.map((item, index) => (
          <div 
            key={index} 
            className="rounded-lg border bg-background p-4"
          >
            <div className="flex items-start gap-3">
              <span className="text-chart-2 mt-0.5">&#10003;</span>
              <div className="space-y-1">
                <h4 className="font-semibold">{item.element}</h4>
                <p className="text-sm text-muted-foreground">{item.why_it_works}</p>
                <span className="inline-block text-xs bg-chart-2/10 text-chart-2 px-2 py-0.5 rounded-md mt-1">
                  {item.principle}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
