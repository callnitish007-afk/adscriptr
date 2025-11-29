import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Lightbulb, AlertCircle } from "lucide-react";

interface BiasUsed {
  name: string;
  explanation: string;
  strength: number;
}

interface BiasMissing {
  name: string;
  how_to_add: string;
}

interface BiasCardProps {
  type: "used" | "missing";
  biases: BiasUsed[] | BiasMissing[];
}

function getStrengthColor(strength: number) {
  if (strength >= 8) return "bg-chart-2/10 text-chart-2";
  if (strength >= 5) return "bg-chart-3/10 text-chart-3";
  return "bg-muted text-muted-foreground";
}

export default function BiasCard({ type, biases }: BiasCardProps) {
  const isUsed = type === "used";
  
  return (
    <Card className="p-6">
      <div className="flex items-center gap-3 mb-6">
        {isUsed ? (
          <Lightbulb className="h-5 w-5 text-chart-3" />
        ) : (
          <AlertCircle className="h-5 w-5 text-chart-1" />
        )}
        <h3 className="font-display text-xl font-semibold">
          {isUsed ? "Cognitive Biases Used" : "Missing Biases"}
        </h3>
      </div>
      <div className="space-y-4">
        {biases.map((bias, index) => (
          <div 
            key={index} 
            className="rounded-lg border bg-background p-4"
          >
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <h4 className="font-semibold">{bias.name}</h4>
              {isUsed && 'strength' in bias && (
                <Badge variant="secondary" className={getStrengthColor(bias.strength)}>
                  {bias.strength}/10
                </Badge>
              )}
            </div>
            <p className="text-sm text-muted-foreground mt-2">
              {isUsed && 'explanation' in bias ? bias.explanation : 'how_to_add' in bias ? bias.how_to_add : ''}
            </p>
          </div>
        ))}
      </div>
    </Card>
  );
}
