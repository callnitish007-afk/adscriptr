import { Card } from "@/components/ui/card";
import { Copy, Check } from "lucide-react";
import { useState } from "react";

interface HooksListProps {
  hooks: string[];
}

export default function HooksList({ hooks }: HooksListProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <Card className="p-6">
      <h3 className="font-display text-xl font-semibold mb-6">Alternative Hooks</h3>
      <div className="space-y-3">
        {hooks.map((hook, index) => (
          <div 
            key={index} 
            className="flex items-start justify-between gap-4 rounded-lg border bg-background p-4"
          >
            <div className="flex items-start gap-3 flex-1">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                {index + 1}
              </span>
              <p className="font-mono text-sm">{hook}</p>
            </div>
            <button
              onClick={() => copyToClipboard(hook, index)}
              className="shrink-0 rounded-md p-2 text-muted-foreground hover-elevate active-elevate-2"
              data-testid={`button-copy-hook-${index}`}
            >
              {copiedIndex === index ? (
                <Check className="h-4 w-4 text-chart-2" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </button>
          </div>
        ))}
      </div>
    </Card>
  );
}
