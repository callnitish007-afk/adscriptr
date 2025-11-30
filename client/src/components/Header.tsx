import { Brain, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { User } from "@shared/schema";

interface HeaderProps {
  onNewAnalysis?: () => void;
  showNewAnalysisButton?: boolean;
  user?: User;
}

export default function Header({ onNewAnalysis, showNewAnalysisButton = false, user }: HeaderProps) {
  const getInitials = (user?: User) => {
    if (!user) return "U";
    const first = user.firstName?.[0] || "";
    const last = user.lastName?.[0] || "";
    return (first + last).toUpperCase() || user.email?.[0]?.toUpperCase() || "U";
  };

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
        <div className="flex items-center gap-4">
          {showNewAnalysisButton && onNewAnalysis && (
            <Button
              onClick={onNewAnalysis}
              data-testid="button-new-analysis-header"
            >
              New Analysis
            </Button>
          )}
          {user && (
            <div className="flex items-center gap-3">
              <Avatar className="h-8 w-8">
                <AvatarImage src={user.profileImageUrl || undefined} alt={user.firstName || "User"} className="object-cover" />
                <AvatarFallback>{getInitials(user)}</AvatarFallback>
              </Avatar>
              <a href="/api/logout">
                <Button variant="ghost" size="icon" data-testid="button-logout">
                  <LogOut className="h-4 w-4" />
                </Button>
              </a>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
