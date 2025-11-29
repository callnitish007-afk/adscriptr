import { Card } from "@/components/ui/card";
import { 
  Target, 
  RotateCcw, 
  Briefcase, 
  BookOpen, 
  Compass, 
  Clock 
} from "lucide-react";

interface MentalModel {
  model: string;
  what_it_means: string;
  script_analysis: string;
}

interface MentalModelCardProps {
  models: MentalModel[];
}

const modelIcons: Record<string, typeof Target> = {
  "First Principles": Target,
  "Inversion": RotateCcw,
  "JTBD": Briefcase,
  "Story Arc": BookOpen,
  "OODA Loop": Compass,
  "5-Second Test": Clock,
};

export default function MentalModelCard({ models }: MentalModelCardProps) {
  return (
    <Card className="p-6">
      <h3 className="font-display text-xl font-semibold mb-6">Mental Models Applied</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {models.map((model, index) => {
          const Icon = modelIcons[model.model] || Target;
          return (
            <div 
              key={index} 
              className="rounded-lg border bg-background p-4"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="h-4 w-4 text-primary" />
                </div>
                <h4 className="font-semibold">{model.model}</h4>
              </div>
              <div className="space-y-3">
                <div>
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                    What it means
                  </span>
                  <p className="text-sm mt-1">{model.what_it_means}</p>
                </div>
                <div>
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                    Script Analysis
                  </span>
                  <p className="text-sm mt-1">{model.script_analysis}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
