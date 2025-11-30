import { Card } from "@/components/ui/card";
import { Brain } from "lucide-react";

interface BiasOpportunity {
  bias: string;
  how_to_apply: string;
  expected_impact: string;
}

interface BiasOpportunitiesCardProps {
  items: BiasOpportunity[];
}

export default function BiasOpportunitiesCard({ items }: BiasOpportunitiesCardProps) {
  return (
    <Card className="p-6">
      <div className="flex items-center gap-3 mb-6">
        <Brain className="h-5 w-5 text-chart-4" />
        <h3 className="font-display text-xl font-semibold">Cognitive Bias Opportunities</h3>
      </div>
      <div className="space-y-4">
        {items.map((item, index) => (
          <div 
            key={index} 
            className="rounded-lg border bg-background p-4"
          >
            <div className="flex items-start gap-3">
              <span className="text-chart-4 mt-0.5">&#129504;</span>
              <div className="space-y-2">
                <h4 className="font-semibold">{item.bias}</h4>
                <p className="text-sm text-muted-foreground">{item.how_to_apply}</p>
                <span className="inline-block text-xs bg-chart-4/10 text-chart-4 px-2 py-0.5 rounded-md mt-1">
                  Expected: {item.expected_impact}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
