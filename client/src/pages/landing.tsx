import { Button } from "@/components/ui/button";
import { Brain, Sparkles, Target, Lightbulb, BarChart3 } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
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
          <a href="/api/login">
            <Button data-testid="button-login">
              Log In
            </Button>
          </a>
        </div>
      </header>

      <main>
        <section className="container mx-auto px-4 md:px-6 lg:px-8 py-16 md:py-24">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              Psychology-Backed
              <br />
              <span className="text-primary">Ad Performance Analysis</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Analyze your ad scripts using cognitive science and behavioral psychology. 
              Get performance predictions, bias analysis, and actionable improvements.
            </p>
            <div className="pt-4">
              <a href="/api/login">
                <Button size="lg" className="px-8" data-testid="button-get-started">
                  <Sparkles className="mr-2 h-4 w-4" />
                  Get Started Free
                </Button>
              </a>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 md:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center space-y-4 p-6">
              <div className="mx-auto w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold">Performance Prediction</h3>
              <p className="text-muted-foreground">
                Get cold and warm audience scores to predict how your ad will perform before spending a dollar.
              </p>
            </div>
            <div className="text-center space-y-4 p-6">
              <div className="mx-auto w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Lightbulb className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold">Cognitive Bias Analysis</h3>
              <p className="text-muted-foreground">
                Discover which psychological biases your ad uses and which ones you're missing.
              </p>
            </div>
            <div className="text-center space-y-4 p-6">
              <div className="mx-auto w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <BarChart3 className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold">Actionable Improvements</h3>
              <p className="text-muted-foreground">
                Get specific suggestions, alternative hooks, and shot-by-shot instructions.
              </p>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 md:px-6 lg:px-8 py-16 border-t">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="font-display text-3xl font-bold">Ready to improve your ads?</h2>
            <p className="text-muted-foreground">
              Join marketers who are using psychology to create high-converting ads.
            </p>
            <a href="/api/login">
              <Button size="lg" data-testid="button-start-analyzing">
                Start Analyzing
              </Button>
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
