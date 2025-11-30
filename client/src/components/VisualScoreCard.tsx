import { Card } from "@/components/ui/card";
import { Check, AlertCircle } from "lucide-react";

interface ScoreMetric {
  label: string;
  score: number;
  explanation: string;
  maxScore?: number;
}

interface VisualScoreCardProps {
  overallScore: number;
  metrics: ScoreMetric[];
  justification?: string;
}

function getScoreColor(score: number): string {
  if (score >= 9) return "text-green-500";
  if (score >= 7) return "text-yellow-500";
  if (score >= 5) return "text-orange-500";
  return "text-red-500";
}

function getProgressColor(score: number): string {
  if (score >= 9) return "bg-green-500";
  if (score >= 7) return "bg-yellow-500";
  if (score >= 5) return "bg-orange-500";
  return "bg-red-500";
}

function getBgColor(score: number): string {
  if (score >= 9) return "bg-green-500/5 border-green-500/20";
  if (score >= 7) return "bg-yellow-500/5 border-yellow-500/20";
  if (score >= 5) return "bg-orange-500/5 border-orange-500/20";
  return "bg-red-500/5 border-red-500/20";
}

function renderProgressBar(score: number, maxScore: number = 10) {
  const filledBlocks = Math.round(score);
  const emptyBlocks = maxScore - filledBlocks;
  
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: filledBlocks }).map((_, i) => (
        <div 
          key={`filled-${i}`} 
          className={`h-2.5 w-2.5 rounded-sm ${getProgressColor(score)}`}
        />
      ))}
      {Array.from({ length: emptyBlocks }).map((_, i) => (
        <div 
          key={`empty-${i}`} 
          className="h-2.5 w-2.5 rounded-sm bg-muted"
        />
      ))}
    </div>
  );
}

function isPerfect(explanation: string | undefined): boolean {
  if (!explanation) return false;
  const lower = explanation.toLowerCase();
  return lower === "perfect" || lower.includes("perfect") || lower === "n/a";
}

export default function VisualScoreCard({ 
  overallScore, 
  metrics,
  justification 
}: VisualScoreCardProps) {
  return (
    <Card className="p-6 md:p-8">
      <div className="space-y-6">
        <div className="text-center pb-4 border-b">
          <span className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
            Overall Copy Score
          </span>
          <div className={`font-display font-bold text-6xl md:text-7xl mt-2 ${getScoreColor(overallScore)}`}>
            {overallScore.toFixed(1)}
            <span className="text-2xl text-muted-foreground">/10</span>
          </div>
        </div>

        <div className="space-y-3">
          {metrics.map((metric, index) => {
            const perfect = isPerfect(metric.explanation);
            const needsWork = metric.score < 10 && !perfect;
            
            return (
              <div 
                key={index} 
                className={`rounded-lg border p-3 ${needsWork ? getBgColor(metric.score) : 'bg-muted/30 border-transparent'}`}
              >
                <div className="flex items-center justify-between gap-4 mb-1">
                  <span className="text-sm font-medium">
                    {metric.label}
                  </span>
                  <div className="flex items-center gap-2">
                    {renderProgressBar(metric.score, metric.maxScore || 10)}
                    <span className={`font-display font-semibold text-sm min-w-10 text-right ${getScoreColor(metric.score)}`}>
                      {metric.score}/10
                    </span>
                  </div>
                </div>
                
                {metric.explanation && (
                  <div className="flex items-start gap-2 mt-2">
                    {perfect ? (
                      <Check className="h-3.5 w-3.5 text-green-500 mt-0.5 shrink-0" />
                    ) : (
                      <AlertCircle className="h-3.5 w-3.5 text-muted-foreground mt-0.5 shrink-0" />
                    )}
                    <p className={`text-xs ${perfect ? 'text-green-600 dark:text-green-400' : 'text-muted-foreground'}`}>
                      {metric.explanation}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {justification && (
          <div className="pt-4 border-t">
            <p className="text-sm text-muted-foreground">{justification}</p>
          </div>
        )}
      </div>
    </Card>
  );
}
