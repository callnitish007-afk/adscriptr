import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Beaker, Copy, ChevronDown, ChevronUp, TrendingDown, Users, Clock, Fingerprint, HelpCircle } from "lucide-react";
import { useState } from "react";

interface ABVariant {
  variant: string;
  principle: string;
  principle_explanation: string;
  full_copy: string;
  why_this_angle: string;
}

interface MultiVariantCardProps {
  variants: ABVariant[];
}

const principleIcons: Record<string, typeof TrendingDown> = {
  "Loss Aversion": TrendingDown,
  "Social Proof": Users,
  "Scarcity": Clock,
  "Identity": Fingerprint,
  "Curiosity Gap": HelpCircle,
};

const principleColors: Record<string, string> = {
  "Loss Aversion": "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20",
  "Social Proof": "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
  "Scarcity": "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20",
  "Identity": "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
  "Curiosity Gap": "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
};

const variantLabels: Record<string, string> = {
  "A": "Variant A",
  "B": "Variant B",
  "C": "Variant C",
  "D": "Variant D",
  "E": "Variant E",
};

export default function MultiVariantCard({ variants }: MultiVariantCardProps) {
  const [expandedVariants, setExpandedVariants] = useState<Set<string>>(new Set(["A"]));
  const [copiedVariant, setCopiedVariant] = useState<string | null>(null);

  const toggleExpanded = (variant: string) => {
    const newExpanded = new Set(expandedVariants);
    if (newExpanded.has(variant)) {
      newExpanded.delete(variant);
    } else {
      newExpanded.add(variant);
    }
    setExpandedVariants(newExpanded);
  };

  const copyToClipboard = async (text: string, variant: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedVariant(variant);
    setTimeout(() => setCopiedVariant(null), 2000);
  };

  if (!variants || variants.length === 0) {
    return null;
  }

  return (
    <Card className="p-6">
      <div className="flex items-center gap-3 mb-6">
        <Beaker className="h-5 w-5 text-chart-4" />
        <h3 className="font-display text-xl font-semibold">Multi-Variant Testing</h3>
        <Badge variant="secondary" className="ml-2">5 Angles</Badge>
      </div>

      <p className="text-sm text-muted-foreground mb-6">
        Each variant rewrites your ad through a different psychological lens. Test these against each other to find what resonates with your audience.
      </p>

      <div className="space-y-4">
        {variants.map((v) => {
          const Icon = principleIcons[v.principle] || HelpCircle;
          const colorClass = principleColors[v.principle] || "bg-muted text-muted-foreground";
          const isExpanded = expandedVariants.has(v.variant);

          return (
            <div
              key={v.variant}
              className="rounded-lg border bg-background overflow-hidden"
              data-testid={`variant-${v.variant.toLowerCase()}`}
            >
              <button
                onClick={() => toggleExpanded(v.variant)}
                className="w-full flex items-center justify-between p-4 text-left hover-elevate"
                data-testid={`button-toggle-variant-${v.variant.toLowerCase()}`}
              >
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-chart-4/10 text-chart-4 text-sm font-bold">
                    {v.variant}
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold">{v.principle}</h4>
                      <Badge variant="outline" className={`text-xs ${colorClass}`}>
                        <Icon className="h-3 w-3 mr-1" />
                        {variantLabels[v.variant]}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mt-0.5">
                      {v.principle_explanation}
                    </p>
                  </div>
                </div>
                {isExpanded ? (
                  <ChevronUp className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                )}
              </button>

              {isExpanded && (
                <div className="px-4 pb-4 space-y-4">
                  <div className="rounded-lg bg-muted/50 p-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                        Full Ad Copy
                      </span>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => copyToClipboard(v.full_copy, v.variant)}
                        className="h-7 text-xs gap-1.5"
                        data-testid={`button-copy-variant-${v.variant.toLowerCase()}`}
                      >
                        <Copy className="h-3 w-3" />
                        {copiedVariant === v.variant ? "Copied!" : "Copy"}
                      </Button>
                    </div>
                    <div className="text-sm whitespace-pre-wrap font-mono leading-relaxed">
                      {v.full_copy}
                    </div>
                  </div>

                  <div className="rounded-lg border border-chart-4/20 bg-chart-4/5 p-4">
                    <span className="text-xs font-medium text-chart-4 uppercase tracking-wide block mb-2">
                      Why This Angle Works for Your Audience
                    </span>
                    <p className="text-sm text-foreground/80">
                      {v.why_this_angle}
                    </p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Card>
  );
}
