import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface ScoreMetric {
  label: string;
  score: number;
  maxScore?: number;
}

interface VisualScoreCardProps {
  overallScore: number;
  metrics: ScoreMetric[];
  justification?: string;
}

function getScoreColor(score: number): string {
  if (score >= 8) return "text-green-500";
  if (score >= 6) return "text-yellow-500";
  if (score >= 4) return "text-orange-500";
  return "text-red-500";
}

function getProgressColor(score: number): string {
  if (score >= 8) return "bg-green-500";
  if (score >= 6) return "bg-yellow-500";
  if (score >= 4) return "bg-orange-500";
  return "bg-red-500";
}

function renderProgressBar(score: number, maxScore: number = 10) {
  const percentage = (score / maxScore) * 100;
  const filledBlocks = Math.round(score);
  const emptyBlocks = maxScore - filledBlocks;
  
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: filledBlocks }).map((_, i) => (
        <div 
          key={`filled-${i}`} 
          className={`h-3 w-3 rounded-sm ${getProgressColor(score)}`}
        />
      ))}
      {Array.from({ length: emptyBlocks }).map((_, i) => (
        <div 
          key={`empty-${i}`} 
          className="h-3 w-3 rounded-sm bg-muted"
        />
      ))}
    </div>
  );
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

        <div className="space-y-4">
          {metrics.map((metric, index) => (
            <div key={index} className="flex items-center justify-between gap-4">
              <span className="text-sm font-medium min-w-32 shrink-0">
                {metric.label}:
              </span>
              <div className="flex items-center gap-3 flex-1 justify-end">
                {renderProgressBar(metric.score, metric.maxScore || 10)}
                <span className={`font-display font-semibold text-sm min-w-12 text-right ${getScoreColor(metric.score)}`}>
                  {metric.score}/10
                </span>
              </div>
            </div>
          ))}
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
