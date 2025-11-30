import { Brain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "wouter";

interface HeaderProps {
  onNewAnalysis?: () => void;
  showNewAnalysisButton?: boolean;
}

export default function Header({ onNewAnalysis, showNewAnalysisButton = false }: HeaderProps) {
  const [location] = useLocation();
  
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6 lg:px-8 gap-4">
        <div className="flex items-center gap-3">
          <Link href="/">
            <div className="flex items-center gap-3 cursor-pointer">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <Brain className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-display text-xl font-semibold tracking-tight">
                Ad Concept Analyzer
              </span>
            </div>
          </Link>
        </div>
        <nav className="flex items-center gap-2">
          <Link href="/blog">
            <Button 
              variant={location.startsWith("/blog") ? "secondary" : "ghost"}
              data-testid="link-blog"
            >
              Blog
            </Button>
          </Link>
          {showNewAnalysisButton && onNewAnalysis && (
            <Button
              onClick={onNewAnalysis}
              data-testid="button-new-analysis-header"
            >
              New Analysis
            </Button>
          )}
        </nav>
      </div>
    </header>
  );
}
