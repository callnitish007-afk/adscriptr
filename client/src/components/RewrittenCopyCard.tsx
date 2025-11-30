import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wand2, Copy, Check } from "lucide-react";
import { useState } from "react";

interface RewrittenCopyCardProps {
  copy: string;
}

export default function RewrittenCopyCard({ copy }: RewrittenCopyCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(copy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
        <div className="flex items-center gap-3">
          <Wand2 className="h-5 w-5 text-chart-3" />
          <h3 className="font-display text-xl font-semibold">Rewritten Copy</h3>
        </div>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={handleCopy}
          data-testid="button-copy-rewrite"
        >
          {copied ? (
            <>
              <Check className="mr-2 h-4 w-4" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="mr-2 h-4 w-4" />
              Copy
            </>
          )}
        </Button>
      </div>
      <div className="bg-chart-3/5 border border-chart-3/20 rounded-lg p-4 md:p-6">
        <p className="whitespace-pre-wrap text-sm leading-relaxed">{copy}</p>
      </div>
    </Card>
  );
}
