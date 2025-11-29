import { Card } from "@/components/ui/card";

interface ScoreCardProps {
  title: string;
  score: number;
  maxScore?: number;
  description?: string;
  size?: "large" | "medium";
  variant?: "default" | "cold" | "warm";
}

function getScoreColor(score: number, variant: string) {
  if (variant === "cold") return "text-chart-1";
  if (variant === "warm") return "text-chart-3";
  if (score >= 80) return "text-chart-2";
  if (score >= 60) return "text-chart-3";
  if (score >= 40) return "text-chart-4";
  return "text-destructive";
}

function getScoreLabel(score: number) {
  if (score >= 80) return "Excellent";
  if (score >= 60) return "Good";
  if (score >= 40) return "Needs Work";
  return "Poor";
}

export default function ScoreCard({ 
  title, 
  score, 
  maxScore = 100, 
  description,
  size = "medium",
  variant = "default"
}: ScoreCardProps) {
  const scoreColor = getScoreColor(score, variant);
  
  return (
    <Card className="p-6 md:p-8">
      <div className="flex flex-col items-center text-center gap-2">
        <span className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
          {title}
        </span>
        <div className={`font-display font-bold ${scoreColor} ${size === "large" ? "text-6xl md:text-7xl" : "text-5xl md:text-6xl"}`}>
          {score}
          <span className="text-2xl text-muted-foreground">/{maxScore}</span>
        </div>
        {variant === "default" && (
          <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
            score >= 80 ? "bg-chart-2/10 text-chart-2" :
            score >= 60 ? "bg-chart-3/10 text-chart-3" :
            score >= 40 ? "bg-chart-4/10 text-chart-4" :
            "bg-destructive/10 text-destructive"
          }`}>
            {getScoreLabel(score)}
          </span>
        )}
        {description && (
          <p className="text-sm text-muted-foreground mt-2">{description}</p>
        )}
      </div>
    </Card>
  );
}
