import { Card } from "@/components/ui/card";
import { FlaskConical } from "lucide-react";

interface ABTest {
  test_number: number;
  what_to_test: string;
  hypothesis: string;
  framework: string;
}

interface ABTestsCardProps {
  tests: ABTest[];
}

export default function ABTestsCard({ tests }: ABTestsCardProps) {
  return (
    <Card className="p-6">
      <div className="flex items-center gap-3 mb-6">
        <FlaskConical className="h-5 w-5 text-chart-5" />
        <h3 className="font-display text-xl font-semibold">A/B Test Recommendations</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tests.map((test) => (
          <div 
            key={test.test_number} 
            className="rounded-lg border bg-background p-4 space-y-3"
          >
            <div className="flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-chart-5/10 text-chart-5 text-xs font-semibold">
                {test.test_number}
              </span>
              <h4 className="font-semibold text-sm">{test.what_to_test}</h4>
            </div>
            <div className="space-y-1">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                Hypothesis
              </span>
              <p className="text-sm text-muted-foreground">{test.hypothesis}</p>
            </div>
            <span className="inline-block text-xs bg-chart-5/10 text-chart-5 px-2 py-0.5 rounded-md">
              {test.framework}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}
