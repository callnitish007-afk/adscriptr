import { Brain } from "lucide-react";

interface HeaderProps {
  onNewAnalysis?: () => void;
  showNewAnalysisButton?: boolean;
}

export default function Header({ onNewAnalysis, showNewAnalysisButton = false }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6 lg:px-8 gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <Brain className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-display text-xl font-semibold tracking-tight">
            Ad Concept Analyzer
          </span>
        </div>
        {showNewAnalysisButton && onNewAnalysis && (
          <button
            onClick={onNewAnalysis}
            className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover-elevate active-elevate-2"
            data-testid="button-new-analysis-header"
          >
            New Analysis
          </button>
        )}
      </div>
    </header>
  );
}
