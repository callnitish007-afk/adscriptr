import { Card } from "@/components/ui/card";
import { Timer } from "lucide-react";

interface PacingCardProps {
  pacing: string;
}

export default function PacingCard({ pacing }: PacingCardProps) {
  return (
    <Card className="p-6">
      <div className="flex items-center gap-3 mb-4">
        <Timer className="h-5 w-5 text-primary" />
        <h3 className="font-display text-xl font-semibold">Pacing Suggestions</h3>
      </div>
      <div className="prose prose-sm max-w-none text-muted-foreground">
        <p className="whitespace-pre-wrap">{pacing}</p>
      </div>
    </Card>
  );
}
